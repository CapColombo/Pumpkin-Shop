import { Button, Card } from "antd";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { colors, media } from "../theme";

export const CardWrapper = styled.div`
  position: relative;
  height: 100%;
`;

export const StyledCard = styled(Card)`
  border-radius: 16px;
  overflow: hidden;
  height: 100%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid ${colors.border};
  background: ${colors.surface};

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(217, 122, 43, 0.2);
    border-color: ${colors.primary};
  }

  .ant-card-cover {
    background: #fdf3e4;
    position: relative;
    overflow: hidden;
  }

  .ant-card-body {
    padding: 16px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  ${media.mobile`
    border-radius: 12px;
    .ant-card-body {
      padding: 12px;
    }
  `}
`;

export const ImageWrapper = styled(Link)`
  display: block;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  position: relative;
  overflow: hidden;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover img {
    transform: scale(1.06);
  }

  ${media.mobile`
    height: 160px;
    padding: 12px;
  `}
`;

export const QuickViewButton = styled(Button)`
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  opacity: 0;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border: none;

  ${ImageWrapper}:hover & {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  ${media.tablet`
    display: none;
  `}
`;

export const TagsContainer = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  display: flex;
  gap: 6px;
  flex-direction: column;
  z-index: 2;
  pointer-events: none;

  .ant-tag {
    pointer-events: auto;
    margin: 0;
    font-weight: 600;
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  ${media.mobile`
    top: 6px;
    left: 6px;
    gap: 4px;
    .ant-tag {
      font-size: 11px;
      padding: 0 8px;
      line-height: 20px;
    }
  `}
`;

export const FavoriteButton = styled(Button)<{ $isFavorite: boolean }>`
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $isFavorite }) =>
    $isFavorite ? "rgba(220, 38, 38, 0.1)" : "rgba(255, 255, 255, 0.9)"};
  border: ${({ $isFavorite }) =>
    $isFavorite
      ? "1px solid rgba(220, 38, 38, 0.3)"
      : "1px solid rgba(0,0,0,0.06)"};
  color: ${({ $isFavorite }) =>
    $isFavorite ? colors.danger : colors.textSecondary};
  backdrop-filter: blur(4px);
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    background: ${({ $isFavorite }) =>
      $isFavorite ? "rgba(220, 38, 38, 0.2)" : "rgba(255, 255, 255, 1)"};
    color: ${colors.danger};
  }

  &:active {
    transform: scale(0.9);
  }

  ${media.mobile`
    top: 6px;
    right: 6px;
    width: 30px;
    height: 30px;
    font-size: 14px;
  `}
`;

export const ProductName = styled(Link)`
  font-weight: 600;
  font-size: 15px;
  color: ${colors.text};
  display: block;
  min-height: 42px;
  margin-bottom: 10px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    color: ${colors.primary};
  }

  ${media.mobile`
    font-size: 14px;
    min-height: 38px;
    margin-bottom: 8px;
  `}
`;

export const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;

  ${media.mobile`
    gap: 6px;
    margin-bottom: 10px;
  `}
`;

export const CurrentPrice = styled.span`
  font-size: 22px;
  font-weight: 800;
  color: ${colors.primary};
  letter-spacing: -0.5px;

  ${media.mobile`
    font-size: 18px;
  `}
`;

export const OldPriceText = styled.span`
  font-size: 14px;
  color: ${colors.textSecondary};
  text-decoration: line-through;

  ${media.mobile`
    font-size: 12px;
  `}
`;

export const StockBadge = styled.div<{ $inStock: boolean }>`
  font-size: 12px;
  color: ${({ $inStock }) => ($inStock ? colors.success : colors.danger)};
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 10px;

  &::before {
    content: "";
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ $inStock }) =>
      $inStock ? colors.success : colors.danger};
    flex-shrink: 0;
  }

  ${media.mobile`
    font-size: 11px;
  `}
`;

export const ButtonWrapper = styled.div`
  margin-top: auto;

  .ant-btn {
    border-radius: 10px;
    height: 40px;
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .ant-btn-primary {
    background: ${colors.primary};
    border: none;

    &:hover {
      background: ${colors.primaryDark};
      transform: translateY(-2px);
      box-shadow: 0 4px 16px rgba(217, 122, 43, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .ant-btn[disabled] {
    opacity: 0.6;
  }

  ${media.mobile`
    .ant-btn {
      height: 36px;
      font-size: 13px;
    }
  `}
`;

export const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
`;

export const CarouselArrow = styled.button<{ direction: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${({ direction }) => (direction === "left" ? "left: 8px;" : "right: 8px;")}
  transform: translateY(-50%);
  z-index: 2;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: ${colors.text};
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  opacity: 0;
  pointer-events: none;

  ${ImageWrapper}:hover & {
    opacity: 1;
    pointer-events: auto;
  }

  &:hover {
    background: #fff;
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }

  ${media.mobile`
    width: 22px;
    height: 22px;
    font-size: 10px;
    opacity: 0.7;
    pointer-events: auto;
  `}
`;
