export const SORT_OPTIONS = {
  ALL: "all",
  POPULAR: "popular",
  NOVELTY: "novelty",
  CHEAP: "cheap",
  EXPENSIVE: "expensive",
} as const;

export type SortOption = (typeof SORT_OPTIONS)[keyof typeof SORT_OPTIONS];

export const DEFAULT_SORT: SortOption = SORT_OPTIONS.ALL;

export const CATALOG_MESSAGES = {
  LOAD_ERROR: "Ошибка загрузки товаров",
  FAVORITE_ERROR: "Ошибка при обновлении избранного",
  EMPTY: "Товары не найдены",
} as const;
