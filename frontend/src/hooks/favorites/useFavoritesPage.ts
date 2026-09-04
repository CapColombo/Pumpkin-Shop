import { favoritesApi } from "@/api";
import { message } from "antd";
import { useCallback, useState } from "react";
import { useFavoritesStore } from "../../store/favoritesStore";
import { Product } from "../../types";

interface UseFavoritesPageReturn {
  favoriteProducts: Product[];
  loading: boolean;
  loadFavoritesWithProducts: () => Promise<void>;
  handleToggleFavorite: (productId: number) => Promise<void>;
}

export const useFavoritesPage = (
  isAuthenticated: boolean,
): UseFavoritesPageReturn => {
  const { loadFavorites, toggleFavorite, isFavorite } = useFavoritesStore();
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavoritesWithProducts = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      await loadFavorites();
      const data = await favoritesApi.list();
      setFavoriteProducts(Array.isArray(data) ? data : []);
    } catch {
      setFavoriteProducts([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, loadFavorites]);

  const handleToggleFavorite = useCallback(
    async (productId: number) => {
      try {
        await toggleFavorite(productId);

        if (!isFavorite(productId)) {
          setFavoriteProducts((prev) => prev.filter((p) => p.id !== productId));
        }

        message.success(
          isFavorite(productId)
            ? "Добавлено в избранное"
            : "Удалено из избранного",
        );
      } catch {
        message.error("Ошибка при обновлении избранного");
      }
    },
    [toggleFavorite, isFavorite],
  );

  return {
    favoriteProducts,
    loading,
    loadFavoritesWithProducts,
    handleToggleFavorite,
  };
};
