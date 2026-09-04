import ruRU from "antd/locale/ru_RU";
import { ThemeConfig } from "antd";

export const antdLocale = ruRU;

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: "#D97A2B",
    colorPrimaryHover: "#C06A20",
    colorPrimaryActive: "#B05A18",
    borderRadius: 10,
    fontFamily:
      "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    colorText: "#2D2D2D",
    colorTextSecondary: "#6B6B6B",
    colorBgLayout: "#fffaf3",
  },
  components: {
    Button: {
      controlHeight: 40,
      borderRadius: 10,
      fontWeight: 600,
      primaryShadow: "none",
    },
    Card: {
      borderRadiusLG: 16,
    },
    Input: {
      controlHeight: 40,
      borderRadius: 10,
    },
    Select: {
      controlHeight: 40,
      borderRadius: 10,
    },
    Modal: {
      borderRadiusLG: 16,
    },
    Table: {
      borderRadius: 12,
    },
    Tabs: {
      inkBarColor: "#D97A2B",
      itemActiveColor: "#D97A2B",
      itemHoverColor: "#D97A2B",
    },
    Badge: {
      colorBgContainer: "#D97A2B",
    },
    Tag: {
      borderRadius: 6,
    },
  },
};
