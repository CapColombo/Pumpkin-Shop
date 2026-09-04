import { ShopSettings } from "../types/Settings";

export const DEFAULT_SETTINGS: ShopSettings = {
  shopName: "Декоративная тыква",
  shopDescription:
    "Магазин садовых товаров и подарков ручной работы. Дарим тепло и уют с осенним настроением.",
  shopLogo: "/pumpkin.svg",

  phone: "+7 (951) 921-30-08",
  email: "info@tykovka.ru",
  workingHours: "Пн–Вс: 9:00 – 20:00",

  companyName: "ИП Попова А.В.",
  ogrnip: "312345678901234",
  inn: "123456789012",
  companyAddress:
    "Пролетарская улица, 40в, с. Мысы, Краснокамский муниципальный округ, Пермский край",

  socialLinks: [
    { platform: "instagram", url: "#", label: "Instagram", isActive: true },
    { platform: "whatsapp", url: "#", label: "WhatsApp", isActive: true },
    { platform: "telegram", url: "#", label: "Telegram", isActive: true },
  ],

  navLinks: [
    { path: "/about", label: "О магазине", isActive: true },
    { path: "/contacts", label: "Контакты", isActive: true },
    { path: "/delivery", label: "Доставка и оплата", isActive: true },
    { path: "/reviews", label: "Отзывы", isActive: true },
    { path: "/news", label: "Новости", isActive: true },
  ],

  footerLinks: [
    { path: "/delivery", label: "Доставка и оплата", isActive: true },
    { path: "/cabinet", label: "Личный кабинет", isActive: true },
    { path: "/cart", label: "Корзина", isActive: true },
    { path: "/favorites", label: "Избранное", isActive: true },
  ],

  isActive: true,
};
