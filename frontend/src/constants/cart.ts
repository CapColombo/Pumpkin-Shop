export const CART_MESSAGES = {
  EMPTY: "Корзина пуста",
  CHECKOUT_SUCCESS: "Заказ оформлен",
  CHECKOUT_ERROR: "Ошибка оформления заказа",
  PAYMENT_INIT_ERROR: "Не удалось инициализировать оплату",
  PAYMENT_SUCCESS: "Оплата прошла успешно",
  CONTACT_REQUIRED: "Заполните данные для доставки",
  QUANTITY_SYNC_ERROR: "Ошибка обновления количества товаров",
} as const;

export const DEFAULT_CONTACT = {
  name: "",
  phone: "",
  address: "",
  email: "",
};

export const PAYMENT_METHODS = {
  CARD: "card",
  SBP: "sbp",
  INVOICE: "invoice",
} as const;
