export const FAVORITES_MESSAGES = {
  EMPTY: "В избранном пока пусто",
  LOADING: "Загрузка...",
  ITEMS_COUNT: (count: number) => `${count} товаров в избранном`,
  EMPTY_SUBTITLE: "Товары, которые вам понравились",
  ADDED: "Добавлено в избранное",
  REMOVED: "Удалено из избранного",
  ERROR: "Ошибка при обновлении избранного",
} as const;
