export const PRODUCT_MESSAGES = {
  NOT_FOUND_TITLE: "Товар не найден",
  NOT_FOUND_DESCRIPTION:
    "Возможно, товар был удалён или вы перешли по неверной ссылке.",
  BACK_TO_CATALOG: "Перейти в каталог",
  ADD_TO_CART_SUCCESS: (name: string, quantity: number) =>
    `Добавлено в корзину: ${name} (${quantity} шт.)`,
  OUT_OF_STOCK: "Товара нет в наличии",
  NOT_ENOUGH_STOCK: (available: number) => `Доступно только ${available} шт.`,
  FAVORITE_ADDED: "Добавлено в избранное",
  FAVORITE_REMOVED: "Удалено из избранного",
  FAVORITE_WARNING: "Войдите, чтобы добавить в избранное",
  CROSS_SELL_SUCCESS: (productId: number) =>
    `Товар ${productId} добавлен в корзину`,
} as const;

export const PRODUCT_PLACEHOLDER_IMAGE = "/images/placeholder.png";
