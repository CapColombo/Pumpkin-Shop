import { favoritesApi, ordersApi } from "@/api";
import { Order, Product } from "@/types";
import { useCallback, useState } from "react";

interface UseCabinetDataReturn {
  favorites: Product[];
  orders: Order[];
  favLoading: boolean;
  orderLoading: boolean;
  loadData: () => Promise<void>;
}

export const useCabinetData = (): UseCabinetDataReturn => {
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [favLoading, setFavLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(true);

  const loadData = useCallback(async () => {
    setFavLoading(true);
    setOrderLoading(true);

    try {
      const [favs, ords] = await Promise.all([
        favoritesApi.list(),
        ordersApi.list(),
      ]);
      setFavorites(Array.isArray(favs) ? favs : []);
      setOrders(Array.isArray(ords) ? ords : []);
    } catch {
      setFavorites([]);
      setOrders([]);
    } finally {
      setFavLoading(false);
      setOrderLoading(false);
    }
  }, []);

  return {
    favorites,
    orders,
    favLoading,
    orderLoading,
    loadData,
  };
};
