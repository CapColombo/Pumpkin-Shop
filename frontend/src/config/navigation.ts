export interface NavLink {
  path: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { label: "О магазине", path: "/about" },
  { label: "Контакты", path: "/contacts" },
  { label: "Доставка и оплата", path: "/delivery" },
  { label: "Отзывы", path: "/reviews" },
  { label: "Новости", path: "/news" },
];

export const footerLinks: NavLink[] = [
  { label: "Доставка и оплата", path: "/delivery" },
  { label: "Личный кабинет", path: "/cabinet" },
  { label: "Корзина", path: "/cart" },
  { label: "Избранное", path: "/favorites" },
];

export const adminLinks: NavLink[] = [
  { label: "Товары", path: "/admin/products" },
  { label: "Категории", path: "/admin/categories" },
  { label: "Заказы", path: "/admin/orders" },
  { label: "Пользователи", path: "/admin/users" },
];
