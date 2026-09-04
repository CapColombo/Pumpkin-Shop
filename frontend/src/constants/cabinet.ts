export const CABINET_TABS = {
  PROFILE: "profile",
  FAVORITES: "fav",
  ORDERS: "orders",
} as const;

export const TAB_LABELS = {
  [CABINET_TABS.PROFILE]: "Профиль",
  [CABINET_TABS.FAVORITES]: "Избранное",
  [CABINET_TABS.ORDERS]: "Заказы",
} as const;
