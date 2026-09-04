import styled, { css } from "styled-components";
import {
  colors,
  shadows,
  borderRadius,
  glassmorphism,
  glassmorphismDark,
  hoverScale,
  media,
  spacing,
} from "../theme";

export const BaseCard = styled.div<{ isDark?: boolean }>`
  background: ${({ isDark }) => (isDark ? colors.surfaceDark : colors.surface)};
  border-radius: ${borderRadius.lg};
  box-shadow: ${shadows.sm};
  padding: ${spacing.lg};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};

  ${media.tablet`
    padding: ${spacing.md};
    border-radius: ${borderRadius.md};
  `}

  ${media.mobile`
    padding: ${spacing.sm};
    border-radius: ${borderRadius.sm};
  `}
`;

export const HoverCard = styled(BaseCard)`
  ${hoverScale}
`;

export const GlassCard = styled.div<{ isDark?: boolean }>`
  ${({ isDark }) => (isDark ? glassmorphismDark(12) : glassmorphism(12))}
  border-radius: ${borderRadius.lg};
  padding: ${spacing.lg};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${shadows.glow};
  }

  ${media.tablet`
    padding: ${spacing.md};
    border-radius: ${borderRadius.md};
  `}

  ${media.mobile`
    padding: ${spacing.sm};
    border-radius: ${borderRadius.sm};
  `}
`;

export const ProductCardWrapper = styled.div<{ isDark?: boolean }>`
  background: ${({ isDark }) => (isDark ? colors.surfaceDark : colors.surface)};
  border-radius: ${borderRadius.lg};
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: ${shadows.sm};
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};
  position: relative;

  &:hover {
    transform: translateY(-6px) scale(1.01);
    box-shadow: ${shadows.glow};
    border-color: ${colors.primary};
  }

  ${media.tablet`
    border-radius: ${borderRadius.md};
  `}

  ${media.mobile`
    border-radius: ${borderRadius.sm};
  `}
`;

export const ProductImage = styled.div`
  position: relative;
  padding-top: 100%;
  background: #fdf3e4;
  overflow: hidden;

  img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: ${spacing.md};
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover img {
    transform: scale(1.06);
  }

  ${media.mobile`
    img {
      padding: ${spacing.sm};
    }
  `}
`;

export const ProductBadge = styled.span<{
  color?: string;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}>`
  position: absolute;
  ${({ position = "top-left" }) => {
    switch (position) {
      case "top-right":
        return css`
          top: ${spacing.sm};
          right: ${spacing.sm};
        `;
      case "bottom-left":
        return css`
          bottom: ${spacing.sm};
          left: ${spacing.sm};
        `;
      case "bottom-right":
        return css`
          bottom: ${spacing.sm};
          right: ${spacing.sm};
        `;
      default:
        return css`
          top: ${spacing.sm};
          left: ${spacing.sm};
        `;
    }
  }}
  background: ${({ color = colors.primary }) => color};
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 2;
  box-shadow: ${shadows.sm};

  ${media.mobile`
    font-size: 10px;
    padding: 1px 8px;
  `}
`;

export const ProductInfo = styled.div`
  padding: ${spacing.md};

  ${media.mobile`
    padding: ${spacing.sm};
  `}
`;

export const ProductName = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 ${spacing.xs};
  color: ${colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
  height: 44px;

  ${media.mobile`
    font-size: 14px;
    height: 38px;
  `}
`;

export const ProductPrice = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  margin-top: ${spacing.xs};
`;

export const CurrentPrice = styled.span`
  font-size: 20px;
  font-weight: 700;
  color: ${colors.primary};

  ${media.mobile`
    font-size: 17px;
  `}
`;

export const OldPrice = styled.span`
  font-size: 15px;
  color: ${colors.textSecondary};
  text-decoration: line-through;

  ${media.mobile`
    font-size: 13px;
  `}
`;

export const StockStatus = styled.div<{ inStock: boolean }>`
  font-size: 13px;
  color: ${({ inStock }) => (inStock ? colors.success : colors.danger)};
  margin-top: ${spacing.xs};
  display: flex;
  align-items: center;
  gap: 4px;

  &::before {
    content: "";
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ inStock }) => (inStock ? colors.success : colors.danger)};
    flex-shrink: 0;
  }

  ${media.mobile`
    font-size: 12px;
  `}
`;

export const CartItemCard = styled.div<{ isDark?: boolean }>`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md};
  background: ${({ isDark }) => (isDark ? colors.surfaceDark : colors.surface)};
  border-radius: ${borderRadius.md};
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};
  transition: all 0.2s ease;
  align-items: center;

  &:hover {
    border-color: ${colors.primary};
    box-shadow: ${shadows.sm};
  }

  ${media.mobile`
    flex-wrap: wrap;
    padding: ${spacing.sm};
    gap: ${spacing.sm};
  `}
`;

export const CartItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  background: #fdf3e4;
  border-radius: ${borderRadius.sm};
  padding: ${spacing.xs};
  flex-shrink: 0;

  ${media.mobile`
    width: 60px;
    height: 60px;
  `}
`;

export const CartItemInfo = styled.div`
  flex: 1;
  min-width: 0;

  ${media.mobile`
    flex-basis: 100%;
  `}
`;

export const CartItemName = styled.span`
  font-weight: 500;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.mobile`
    font-size: 14px;
  `}
`;

export const CartItemPrice = styled.span`
  color: ${colors.primary};
  font-weight: 600;
  font-size: 18px;

  ${media.mobile`
    font-size: 16px;
  `}
`;

export const CartItemActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  flex-shrink: 0;

  ${media.mobile`
    width: 100%;
    justify-content: flex-end;
  `}
`;

export const AdminCard = styled.div<{ isDark?: boolean }>`
  background: ${({ isDark }) => (isDark ? colors.surfaceDark : colors.surface)};
  border-radius: ${borderRadius.md};
  padding: ${spacing.md};
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${colors.primary};
  }

  ${media.mobile`
    padding: ${spacing.sm};
  `}
`;

export const StatCard = styled.div<{ isDark?: boolean }>`
  ${({ isDark }) => (isDark ? glassmorphismDark(8) : glassmorphism(8))}
  border-radius: ${borderRadius.md};
  padding: ${spacing.md};
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadows.glow};
  }

  .stat-value {
    font-size: 32px;
    font-weight: 700;
    color: ${colors.primary};
  }

  .stat-label {
    font-size: 14px;
    color: ${colors.textSecondary};
    margin-top: ${spacing.xs};
  }

  ${media.mobile`
    padding: ${spacing.sm};
    
    .stat-value {
      font-size: 24px;
    }
  `}
`;
