import { message } from "antd";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { Product } from "../types";

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  image: string;
  qty: number;
  inStock?: boolean;
  maxQty?: number;
}

interface CartStore {
  items: CartItem[];
  add: (product: Product, qty?: number) => void;
  addItem: (item: CartItem) => void;
  setQty: (productId: number, qty: number) => void;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
  total: () => number;
  count: () => number;
  isInCart: (productId: number) => boolean;
  updateMaxQty: (productId: number, maxQty: number) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      add: (product, qty = 1) => {
        const availableQty = product.quantity ?? 0;

        if (availableQty <= 0) {
          message.warning(`Товара "${product.name}" нет в наличии`);
          return;
        }

        set((state) => {
          const existing = state.items.find((i) => i.productId === product.id);

          if (existing) {
            const newQty = existing.qty + qty;
            if (newQty > availableQty) {
              message.warning(
                `Доступно только ${availableQty} шт. товара "${product.name}"`,
              );
              return state;
            }
            return {
              items: state.items.map((i) =>
                i.productId === product.id
                  ? { ...i, qty: newQty, maxQty: availableQty }
                  : i,
              ),
            };
          }

          if (qty > availableQty) {
            message.warning(
              `Доступно только ${availableQty} шт. товара "${product.name}"`,
            );
            return state;
          }

          return {
            items: [
              ...state.items,
              {
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.images?.[0] || "/placeholder.png",
                qty,
                inStock: product.inStock,
                maxQty: availableQty,
              },
            ],
          };
        });
      },

      addItem: (item: CartItem) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId,
          );

          const maxQty = item.maxQty ?? 99;

          if (existing) {
            const newQty = existing.qty + (item.qty || 1);
            if (newQty > maxQty) {
              message.warning(
                `Доступно только ${maxQty} шт. товара "${existing.name}"`,
              );
              return state;
            }
            return {
              items: state.items.map((i) =>
                i.productId === item.productId ? { ...i, qty: newQty } : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                ...item,
                qty: item.qty || 1,
                maxQty: maxQty,
              },
            ],
          };
        });
      },

      setQty: (productId, qty) => {
        set((state) => {
          const item = state.items.find((i) => i.productId === productId);
          if (!item) return state;

          const maxQty = item.maxQty ?? 99;
          const validQty = Math.max(1, Math.min(qty, maxQty));

          if (qty > maxQty) {
            message.warning(
              `Доступно только ${maxQty} шт. товара "${item.name}"`,
            );
          }

          return {
            items: state.items.map((i) =>
              i.productId === productId ? { ...i, qty: validQty } : i,
            ),
          };
        });
      },

      updateMaxQty: (productId, maxQty) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId ? { ...item, maxQty } : item,
          ),
        }));
      },

      increment: (productId) => {
        set((state) => {
          const item = state.items.find((i) => i.productId === productId);
          if (!item) return state;

          const maxQty = item.maxQty ?? 99;
          if (item.qty >= maxQty) {
            message.warning(
              `Доступно только ${maxQty} шт. товара "${item.name}"`,
            );
            return state;
          }

          return {
            items: state.items.map((i) =>
              i.productId === productId ? { ...i, qty: i.qty + 1 } : i,
            ),
          };
        });
      },

      decrement: (productId) => {
        set((state) => {
          const item = state.items.find((i) => i.productId === productId);
          if (item && item.qty <= 1) {
            return {
              items: state.items.filter((i) => i.productId !== productId),
            };
          }
          return {
            items: state.items.map((i) =>
              i.productId === productId ? { ...i, qty: i.qty - 1 } : i,
            ),
          };
        });
      },

      remove: (productId) => {
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        }));
      },

      clear: () => {
        set({ items: [] });
      },

      total: () => {
        return get().items.reduce(
          (sum, item) => sum + item.price * item.qty,
          0,
        );
      },

      count: () => {
        return get().items.reduce((sum, item) => sum + item.qty, 0);
      },

      isInCart: (productId) => {
        return get().items.some((i) => i.productId === productId);
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

// Селекторы
export const useCartItems = () => useCartStore((state) => state.items);
export const useCartTotal = () => useCartStore((state) => state.total());
export const useCartCount = () => useCartStore((state) => state.count());
export const useIsInCart = (productId: number) =>
  useCartStore((state) => state.isInCart(productId));
