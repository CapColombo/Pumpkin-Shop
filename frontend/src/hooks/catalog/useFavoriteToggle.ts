import { favoritesApi } from "@/api";
import { message } from "antd";
import { useCallback } from "react";

export const useFavoriteToggle = (
  setFavorites: React.Dispatch<React.SetStateAction<number[]>>,
) => {
  return useCallback(
    async (productId: number) => {
      try {
        const response = await favoritesApi.toggle(productId);

        setFavorites((prev) =>
          response.isFavorite
            ? [...prev, productId]
            : prev.filter((id) => id !== productId),
        );
      } catch {
        message.error("Ошибка при обновлении избранного");
      }
    },
    [setFavorites],
  );
};
