export interface SocialLink {
  platform: "instagram" | "whatsapp" | "telegram" | "youtube" | "vk";
  url: string;
  label: string;
  isActive: boolean;
}

export interface NavLink {
  path: string;
  label: string;
  isActive: boolean;
}

export interface ContactInfo {
  phone: string;
  email: string;
}

export interface CompanyInfo {
  name: string;
  ogrnip: string;
  inn: string;
  address: string;
}

export interface ShopSettings {
  shopName: string;
  shopDescription: string;
  shopLogo?: string;

  phone: string;
  email: string;
  workingHours: string;

  companyName: string;
  ogrnip: string;
  inn: string;
  companyAddress: string;

  socialLinks: SocialLink[];

  navLinks: NavLink[];
  footerLinks: NavLink[];

  isActive: boolean;
}
