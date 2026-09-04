import { productsApi } from "@/api";
import { CartItem } from "@/store/cartStore";
import { useEffect, useRef } from "react";

interface UseCartSyncProps {
  items: CartItem[];
  updateMaxQty: (productId: number, maxQty: number) => void;
  onError?: (error: string) => void;
}

export const useCartSync = ({
  items,
  updateMaxQty,
  onError,
}: UseCartSyncProps) => {
  const isSyncedRef = useRef(false);

  useEffect(() => {
    if (isSyncedRef.current || items.length === 0) return;

    const syncQuantities = async () => {
      try {
        const productIds = items.map((item) => item.productId);
        const products = await Promise.all(
          productIds.map((id) => productsApi.get(id)),
        );

        products.forEach((product) => {
          if (product && product.quantity !== undefined) {
            updateMaxQty(product.id, product.quantity);
          }
        });

        isSyncedRef.current = true;
      } catch {
        onError?.("Ошибка обновления количества товаров");
      }
    };

    syncQuantities();
  }, [items, updateMaxQty, onError]);

  useEffect(() => {
    if (items.length === 0) {
      isSyncedRef.current = false;
    }
  }, [items.length]);
};
