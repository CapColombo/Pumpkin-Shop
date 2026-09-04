import { createGlobalStyle, css } from "styled-components";

export const colors = {
  primary: "#D97A2B",
  primaryDark: "#C06A20",
  primaryLight: "#F4A261",
  primaryGradient: "linear-gradient(135deg, #D97A2B 0%, #F4A261 100%)",
  primaryGlow: "rgba(217, 122, 43, 0.3)",

  // Светлая тема
  background: "#fffaf3",
  surface: "#ffffff",
  text: "#2D2D2D",
  textSecondary: "#6B6B6B",
  textLight: "#F5F5F5",
  headerBg: "#fef3e6",
  border: "#f0dcc6",
  footerBg: "#3b2418",
  footerText: "#f7e8d7",

  // Тёмная тема
  backgroundDark: "#121212",
  surfaceDark: "#1E1E1E",
  surfaceHoverDark: "#2A2A2A",
  textDark: "#1A1A1A",
  textSecondaryDark: "#B0B0B0",
  headerBgDark: "#1A1A1A",
  borderDark: "#3A3A3A",
  footerBgDark: "#0D0D0D",
  footerTextDark: "#B0B0B0",

  success: "#16a34a",
  warning: "#FAAD14",
  danger: "#dc2626",
  info: "#1890FF",

  // Glass-эффекты
  glass: "rgba(255, 255, 255, 0.15)",
  glassDark: "rgba(30, 30, 30, 0.7)",
  glassBorder: "rgba(255, 255, 255, 0.2)",
  glassBorderDark: "rgba(255, 255, 255, 0.08)",
} as const;

export const shadows = {
  sm: "0 2px 8px rgba(0, 0, 0, 0.06)",
  md: "0 4px 16px rgba(0, 0, 0, 0.10)",
  lg: "0 8px 32px rgba(0, 0, 0, 0.14)",
  xl: "0 12px 48px rgba(0, 0, 0, 0.18)",
  glow: "0 0 30px rgba(217, 122, 43, 0.25)",
  glowStrong: "0 0 50px rgba(217, 122, 43, 0.35)",
  glass: "0 8px 32px rgba(0, 0, 0, 0.10)",
  glassDark: "0 8px 32px rgba(0, 0, 0, 0.35)",
} as const;

export const breakpoints = {
  mobile: "576px",
  tablet: "768px",
  desktop: "1024px",
  wide: "1200px",
  ultraWide: "1440px",
} as const;

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
  xxxl: "64px",
} as const;

export const borderRadius = {
  sm: "6px",
  md: "10px",
  lg: "16px",
  xl: "24px",
  circle: "50%",
} as const;

export const fontSizes = {
  xs: "12px",
  sm: "14px",
  md: "16px",
  lg: "20px",
  xl: "24px",
  xxl: "30px",
  xxxl: "36px",
} as const;

export const glassmorphism = (blur = 10, opacity = 0.15) => css`
  background: rgba(255, 255, 255, ${opacity});
  backdrop-filter: blur(${blur}px);
  -webkit-backdrop-filter: blur(${blur}px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: ${shadows.glass};
`;

export const glassmorphismDark = (blur = 10, opacity = 0.1) => css`
  background: rgba(30, 30, 30, ${opacity});
  backdrop-filter: blur(${blur}px);
  -webkit-backdrop-filter: blur(${blur}px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: ${shadows.glassDark};
`;

export const hoverScale = css`
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  &:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow: ${shadows.glow};
  }
`;

export const hoverScaleDark = css`
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  &:hover {
    transform: translateY(-4px) scale(1.01);
    box-shadow: 0 8px 32px rgba(217, 122, 43, 0.2);
  }
`;

export const fadeIn = css`
  animation: fadeIn 0.4s ease forwards;
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const pulse = css`
  animation: pulse 2s ease-in-out infinite;
  @keyframes pulse {
    0%,
    100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }
`;

export const shimmerAnimation = css`
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }
`;

export const media = {
  mobile: (strings: TemplateStringsArray, ...args: any[]) => css`
    @media (max-width: ${breakpoints.mobile}) {
      ${css(strings, ...args)}
    }
  `,
  tablet: (strings: TemplateStringsArray, ...args: any[]) => css`
    @media (max-width: ${breakpoints.tablet}) {
      ${css(strings, ...args)}
    }
  `,
  desktop: (strings: TemplateStringsArray, ...args: any[]) => css`
    @media (max-width: ${breakpoints.desktop}) {
      ${css(strings, ...args)}
    }
  `,
  wide: (strings: TemplateStringsArray, ...args: any[]) => css`
    @media (min-width: ${breakpoints.wide}) {
      ${css(strings, ...args)}
    }
  `,
};

export const GlobalStyle = createGlobalStyle`
  /* ===== Базовый сброс ===== */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    background-color: ${colors.background};
    color: ${colors.text};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    line-height: 1.6;
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  body.dark-mode {
    background-color: ${colors.backgroundDark};
    color: ${colors.textLight};

    /* ---- Ant Design компоненты ---- */

    /* Card */
    .ant-card {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }
    .ant-card-head {
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }

    /* Table */
    .ant-table {
      background: ${colors.surfaceDark};
      color: ${colors.textLight};
    }
    .ant-table-thead > tr > th {
      background: ${colors.surfaceDark};
      color: ${colors.textLight};
      border-color: ${colors.borderDark};
    }
    .ant-table-tbody > tr > td {
      border-color: ${colors.borderDark};
    }
    .ant-table-tbody > tr:hover > td {
      background: rgba(217, 122, 43, 0.08);
    }

    /* Modal */
    .ant-modal-content {
      background: ${colors.surfaceDark};
      color: ${colors.textLight};
    }
    .ant-modal-header {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }
    .ant-modal-close {
      color: ${colors.textLight};
    }
    .ant-modal-close:hover {
      color: ${colors.primary};
    }

    /* Inputs */
    .ant-input,
    .ant-input-number,
    .ant-select-selector,
    .ant-picker,
    .ant-input-affix-wrapper {
      background: ${colors.surfaceDark} !important;
      border-color: ${colors.borderDark} !important;
      color: ${colors.textLight} !important;
    }
    .ant-input::placeholder,
    .ant-input-number::placeholder {
      color: ${colors.textSecondary} !important;
    }
    .ant-input-affix-wrapper .ant-input {
      background: transparent !important;
    }
    .ant-input-prefix {
      color: ${colors.textSecondary} !important;
    }

    /* Form */
    .ant-form-item-label > label {
      color: ${colors.textLight} !important;
    }

    /* Tabs */
    .ant-tabs-tab {
      color: ${colors.textSecondary} !important;
    }
    .ant-tabs-tab-active {
      color: ${colors.primary} !important;
    }
    .ant-tabs-ink-bar {
      background: ${colors.primary} !important;
    }
    .ant-tabs-tab:hover {
      color: ${colors.primaryLight} !important;
    }

    /* Tag */
    .ant-tag {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }

    /* Empty */
    .ant-empty-description {
      color: ${colors.textSecondary};
    }

    /* Switch */
    .ant-switch {
      background: ${colors.borderDark};
    }
    .ant-switch-checked {
      background: ${colors.primary};
    }

    /* Dropdown */
    .ant-dropdown {
      background: ${colors.surfaceDark};
    }
    .ant-dropdown-menu {
      background: ${colors.surfaceDark};
    }
    .ant-dropdown-menu-item {
      color: ${colors.textLight};
    }
    .ant-dropdown-menu-item:hover {
      background: ${colors.surfaceHoverDark};
    }

    /* Breadcrumb */
    .ant-breadcrumb {
      color: ${colors.textSecondary};
    }
    .ant-breadcrumb a {
      color: ${colors.textSecondary};
    }
    .ant-breadcrumb a:hover {
      color: ${colors.primary};
    }

    /* Collapse */
    .ant-collapse {
      background: transparent;
    }
    .ant-collapse-header {
      color: ${colors.textLight} !important;
    }
    .ant-collapse-content {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }
    .ant-collapse-item {
      border-color: ${colors.borderDark};
    }
    .ant-collapse-arrow {
      color: ${colors.textSecondary} !important;
    }

    /* Radio */
    .ant-radio-button-wrapper {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }
    .ant-radio-button-wrapper:not(:first-child)::before {
      background: ${colors.borderDark};
    }
    .ant-radio-button-wrapper-checked {
      background: ${colors.primary};
      border-color: ${colors.primary};
      color: #fff !important;
    }
    .ant-radio-button-wrapper-checked:hover {
      background: ${colors.primaryDark};
    }
    .ant-radio-button-wrapper:hover {
      color: ${colors.primary};
    }
    .ant-radio-inner {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
    }
    .ant-radio-checked .ant-radio-inner {
      border-color: ${colors.primary};
    }

    /* Badge */
    .ant-badge-count {
      background: ${colors.primary};
    }

    /* InputNumber */
    .ant-input-number-handler-wrap {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
    }
    .ant-input-number-handler-up,
    .ant-input-number-handler-down {
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }
    .ant-input-number-handler-up:hover,
    .ant-input-number-handler-down:hover {
      color: ${colors.primary};
    }

    /* Select */
    .ant-select-dropdown {
      background: ${colors.surfaceDark};
    }
    .ant-select-item {
      color: ${colors.textLight};
    }
    .ant-select-item-option-active {
      background: ${colors.surfaceHoverDark};
    }
    .ant-select-item-option-selected {
      background: rgba(217, 122, 43, 0.15);
      color: ${colors.primary};
    }

    /* Drawer */
    .ant-drawer-content {
      background: ${colors.surfaceDark};
    }
    .ant-drawer-header {
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }
    .ant-drawer-title {
      color: ${colors.textLight};
    }
    .ant-drawer-close {
      color: ${colors.textLight};
    }

    /* Message */
    .ant-message-notice-content {
      background: ${colors.surfaceDark};
      color: ${colors.textLight};
      border-color: ${colors.borderDark};
    }

    /* Popconfirm */
    .ant-popover-inner {
      background: ${colors.surfaceDark};
      color: ${colors.textLight};
    }
    .ant-popover-title {
      color: ${colors.textLight};
    }
    .ant-popover-inner-content {
      color: ${colors.textSecondary};
    }

    /* Upload */
    .ant-upload {
      background: ${colors.surfaceDark};
      border-color: ${colors.borderDark};
      color: ${colors.textLight};
    }

    /* Spin */
    .ant-spin {
      color: ${colors.primary};
    }
    .ant-spin-dot-item {
      background: ${colors.primary};
    }
  }

  /* Ссылки */
  a {
    color: ${colors.primaryDark};
    text-decoration: none;
    transition: color 0.2s ease;
  }
  a:hover {
    color: ${colors.primary};
  }
  body.dark-mode a {
    color: ${colors.primaryLight};
  }
  body.dark-mode a:hover {
    color: ${colors.primary};
  }

  /* Заголовки */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: ${colors.text};
    font-weight: 700;
    line-height: 1.3;
    transition: color 0.3s ease;
  }
  body.dark-mode h1,
  body.dark-mode h2,
  body.dark-mode h3,
  body.dark-mode h4 {
    color: ${colors.textLight};
  }

  /* Кнопки */
  .ant-btn-primary {
    box-shadow: none;
    border: none;
    background: ${colors.primary};
    transition: all 0.3s ease;
  }
  .ant-btn-primary:not(:disabled) {
    background: ${colors.primary};
  }
  .ant-btn-primary:not(:disabled):hover {
    background: ${colors.primaryDark} !important;
    transform: translateY(-1px);
    box-shadow: ${shadows.glow};
  }
  .ant-btn-primary:not(:disabled):active {
    transform: translateY(0);
  }
  .ant-btn-primary[disabled] {
    background: ${colors.textSecondary};
    opacity: 0.6;
  }

  /* Glass-кнопка */
  .btn-glass {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #fff;
    transition: all 0.3s ease;
  }
  .btn-glass:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
    box-shadow: ${shadows.glow};
  }

  /* Секции */
  .section-title {
    font-size: ${fontSizes.xxl};
    font-weight: 700;
    margin: 0 0 8px;
    color: ${colors.text};
    transition: color 0.3s ease;

    ${media.tablet`
      font-size: ${fontSizes.xl};
    `}
    ${media.mobile`
      font-size: ${fontSizes.lg};
    `}
  }
  body.dark-mode .section-title {
    color: ${colors.textLight};
  }

  .section-subtitle {
    color: ${colors.textSecondary};
    font-size: ${fontSizes.md};
    margin: 0 0 28px;
    transition: color 0.3s ease;

    ${media.mobile`
      font-size: ${fontSizes.sm};
      margin-bottom: 20px;
    `}
  }
  body.dark-mode .section-subtitle {
    color: ${colors.textSecondaryDark};
  }

  /* Скроллбар */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  ::-webkit-scrollbar-track {
    background: ${colors.border};
    border-radius: 4px;
  }
  ::-webkit-scrollbar-thumb {
    background: ${colors.primary};
    border-radius: 4px;
    transition: background 0.2s ease;
  }
  ::-webkit-scrollbar-thumb:hover {
    background: ${colors.primaryDark};
  }
  body.dark-mode ::-webkit-scrollbar-track {
    background: ${colors.borderDark};
  }

  /* Выделение текста */
  ::selection {
    background: ${colors.primary};
    color: #fff;
  }

  .text-center {
    text-align: center;
  }
  .text-primary {
    color: ${colors.primary};
  }
  .text-secondary {
    color: ${colors.textSecondary};
  }

  .mt-1 {
    margin-top: ${spacing.sm};
  }
  .mt-2 {
    margin-top: ${spacing.md};
  }
  .mt-3 {
    margin-top: ${spacing.lg};
  }
  .mt-4 {
    margin-top: ${spacing.xl};
  }
  .mb-1 {
    margin-bottom: ${spacing.sm};
  }
  .mb-2 {
    margin-bottom: ${spacing.md};
  }
  .mb-3 {
    margin-bottom: ${spacing.lg};
  }
  .mb-4 {
    margin-bottom: ${spacing.xl};
  }

  .flex {
    display: flex;
  }
  .flex-center {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .flex-between {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .flex-column {
    display: flex;
    flex-direction: column;
  }
  .gap-1 {
    gap: ${spacing.sm};
  }
  .gap-2 {
    gap: ${spacing.md};
  }
  .gap-3 {
    gap: ${spacing.lg};
  }

  .hidden-mobile {
    ${media.mobile`
      display: none !important;
    `}
  }
  .hidden-tablet {
    ${media.tablet`
      display: none !important;
    `}
  }
  .hidden-desktop {
    ${media.desktop`
      display: none !important;
    `}
  }
  .w-full {
    width: 100%;
  }
`;

export default {
  colors,
  shadows,
  breakpoints,
  spacing,
  borderRadius,
  fontSizes,
  glassmorphism,
  glassmorphismDark,
  hoverScale,
  hoverScaleDark,
  fadeIn,
  pulse,
  shimmerAnimation,
  media,
  GlobalStyle,
};
