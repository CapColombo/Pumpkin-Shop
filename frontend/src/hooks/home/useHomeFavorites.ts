import { message } from "antd";
import { useEffect } from "react";
import { HOME_MESSAGES } from "../../constants/home";
import { useAuthStore } from "../../store/authStore";
import { useFavoritesStore } from "../../store/favoritesStore";

export const useHomeFavorites = () => {
  const { isAuthenticated } = useAuthStore();
  const { loadFavorites, toggleFavorite, isFavorite } = useFavoritesStore();

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
    }
  }, [isAuthenticated, loadFavorites]);

  const handleToggleFavorite = async (productId: number) => {
    if (!isAuthenticated) {
      message.warning(HOME_MESSAGES.FAVORITE_WARNING);
      return;
    }

    try {
      await toggleFavorite(productId);
    } catch {
      message.error(HOME_MESSAGES.FAVORITE_ERROR);
    }
  };

  return {
    isFavorite,
    handleToggleFavorite,
  };
};
