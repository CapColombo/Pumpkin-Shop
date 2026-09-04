import styled, { css } from "styled-components";
import { colors, shadows, borderRadius, spacing, media } from "../theme";

export const BaseButton = styled.button<{
  variant?: "primary" | "secondary" | "ghost" | "danger" | "success";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  isDark?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.xs};
  border: none;
  border-radius: ${borderRadius.md};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
  font-family: inherit;
  position: relative;
  overflow: hidden;

  /* Размеры */
  ${({ size = "medium" }) => {
    switch (size) {
      case "small":
        return css`
          padding: 6px 14px;
          font-size: 13px;
          border-radius: ${borderRadius.sm};
        `;
      case "large":
        return css`
          padding: 12px 32px;
          font-size: 17px;
          border-radius: ${borderRadius.md};
        `;
      default:
        return css`
          padding: 9px 24px;
          font-size: 15px;
        `;
    }
  }}

  /* Полная ширина */
  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
      justify-content: center;
    `}

  /* Варианты */
  ${({ variant = "primary", isDark }) => {
    switch (variant) {
      case "secondary":
        return css`
          background: transparent;
          color: ${colors.primary};
          border: 2px solid ${colors.primary};

          &:hover {
            background: ${colors.primary};
            color: #fff;
            transform: translateY(-2px);
            box-shadow: ${shadows.glow};
          }

          &:active {
            transform: translateY(0);
          }
        `;
      case "ghost":
        return css`
          background: transparent;
          color: ${isDark ? colors.textLight : colors.text};

          &:hover {
            background: rgba(217, 122, 43, 0.1);
            color: ${colors.primary};
          }
        `;
      case "danger":
        return css`
          background: ${colors.danger};
          color: #fff;

          &:hover {
            background: #b91c1c;
            transform: translateY(-2px);
            box-shadow: 0 4px 16px rgba(220, 38, 38, 0.3);
          }

          &:active {
            transform: translateY(0);
          }
        `;
      case "success":
        return css`
          background: ${colors.success};
          color: #fff;

          &:hover {
            background: #15803d;
            transform: translateY(-2px);
            box-shadow: 0 4px 16px rgba(22, 163, 74, 0.3);
          }

          &:active {
            transform: translateY(0);
          }
        `;
      default: // primary
        return css`
          background: ${colors.primary};
          color: #fff;
          box-shadow: ${shadows.sm};

          &:hover {
            background: ${colors.primaryDark};
            transform: translateY(-2px);
            box-shadow: ${shadows.glow};
          }

          &:active {
            transform: translateY(0);
          }

          &:disabled {
            opacity: 0.6;
            cursor: not-allowed;
            transform: none !important;
            box-shadow: none !important;
          }
        `;
    }
  }}

  /* Адаптив */
  ${media.mobile`
    ${({ size = "medium" }) => {
      switch (size) {
        case "large":
          return css`
            padding: 10px 24px;
            font-size: 15px;
          `;
        case "small":
          return css`
            padding: 4px 10px;
            font-size: 12px;
          `;
        default:
          return css`
            padding: 7px 16px;
            font-size: 14px;
          `;
      }
    }}
  `}

  /* Ripple-эффект при клике */
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.3) 0%,
      transparent 70%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }

  &:active::after {
    opacity: 1;
    transition: opacity 0s;
  }
`;

export const GlassButton = styled(BaseButton)`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  box-shadow: ${shadows.sm};

  &:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
    box-shadow: ${shadows.glow};
  }

  ${({ variant = "primary" }) =>
    variant === "primary" &&
    css`
      background: rgba(217, 122, 43, 0.7);
      border-color: rgba(217, 122, 43, 0.3);

      &:hover {
        background: rgba(217, 122, 43, 0.85);
      }
    `}
`;

export const IconButton = styled.button<{
  variant?: "primary" | "ghost" | "danger";
  size?: "small" | "medium";
  isDark?: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: ${borderRadius.circle};
  padding: 0;

  /* Размеры */
  ${({ size = "medium" }) => {
    const sizeMap = {
      small: "32px",
      medium: "40px",
    };
    return css`
      width: ${sizeMap[size]};
      height: ${sizeMap[size]};
      font-size: ${size === "small" ? "16px" : "20px"};
    `;
  }}

  /* Варианты */
  ${({ variant = "ghost", isDark }) => {
    switch (variant) {
      case "primary":
        return css`
          color: ${colors.primary};
          background: rgba(217, 122, 43, 0.1);

          &:hover {
            background: rgba(217, 122, 43, 0.2);
            transform: scale(1.1);
          }
        `;
      case "danger":
        return css`
          color: ${colors.danger};

          &:hover {
            background: rgba(220, 38, 38, 0.1);
            transform: scale(1.1);
          }
        `;
      default:
        return css`
          color: ${isDark ? colors.textLight : colors.textSecondary};

          &:hover {
            background: rgba(217, 122, 43, 0.1);
            color: ${colors.primary};
            transform: scale(1.1);
          }
        `;
    }
  }}

  &:active {
    transform: scale(0.9);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const LoadingButton = styled(BaseButton)<{ loading?: boolean }>`
  position: relative;
  color: ${({ loading }) => (loading ? "transparent !important" : "inherit")};

  .spinner {
    display: ${({ loading }) => (loading ? "inline-block" : "none")};
    position: absolute;
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: #fff;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const SocialButton = styled(BaseButton)`
  background: transparent;
  border: 1px solid ${colors.border};
  color: ${colors.text};

  &:hover {
    border-color: ${colors.primary};
    color: ${colors.primary};
    transform: translateY(-2px);
    box-shadow: ${shadows.sm};
  }

  svg {
    width: 20px;
    height: 20px;
  }

  ${media.mobile`
    padding: 6px 12px;
    font-size: 13px;
  `}
`;
