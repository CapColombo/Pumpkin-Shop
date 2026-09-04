import styled from "styled-components";
import { colors, media } from "../theme";

export const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px 56px;

  ${media.tablet`
    padding: 24px 16px 40px;
  `}

  ${media.mobile`
    padding: 16px 12px 32px;
  `}
`;

export const ImageWrapper = styled.div`
  background: #fdf3e4;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 420px;
  padding: 20px;

  img {
    max-width: 90%;
    max-height: 400px;
    object-fit: contain;
  }

  ${media.tablet`
    min-height: 320px;
    img {
      max-height: 300px;
    }
  `}

  ${media.mobile`
    min-height: 240px;
    border-radius: 14px;
    padding: 12px;
    img {
      max-height: 220px;
    }
  `}
`;

export const InfoBlock = styled.div`
  h1 {
    font-size: 28px;
    margin: 0 0 8px;
  }

  ${media.mobile`
    h1 {
      font-size: 22px;
    }
  `}
`;

export const ProductTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin: 0 0 8px;
  color: ${colors.text};

  ${media.mobile`
    font-size: 22px;
  `}
`;

export const TagsWrapper = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
`;

export const PriceRow = styled.div`
  font-size: 18px;
  margin-bottom: 20px;
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
`;

export const CurrentPrice = styled.span`
  font-size: 30px;
  font-weight: 800;
  color: ${colors.primary};

  ${media.mobile`
    font-size: 26px;
  `}
`;

export const OldPrice = styled.span`
  text-decoration: line-through;
  color: ${colors.textSecondary};
  font-size: 18px;
`;

export const Description = styled.p`
  font-size: 16px;
  line-height: 1.7;
  color: ${colors.textSecondary};
  margin-bottom: 12px;

  ${media.mobile`
    font-size: 14px;
  `}
`;

export const StockStatus = styled.p<{ $inStock: boolean }>`
  color: ${({ $inStock }) => ($inStock ? colors.success : colors.danger)};
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 4px;
`;

export const ActionsRow = styled.div`
  display: flex;
  gap: 16px;
  align-items: center;
  margin-top: 20px;
  flex-wrap: wrap;

  ${media.mobile`
    gap: 10px;
    .ant-btn {
      flex: 1;
      min-width: 120px;
    }
  `}
`;

export const LoaderWrapper = styled.div`
  text-align: center;
  padding: 80px 0;
`;

export const NotFoundWrapper = styled.div`
  text-align: center;
  padding: 80px 0;

  h2 {
    font-size: 28px;
    margin-bottom: 12px;
  }

  p {
    color: ${colors.textSecondary};
    margin-bottom: 24px;
  }
`;

export const CarouselArrow = styled.button<{ direction: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${({ direction }) => (direction === "left" ? "left: 12px;" : "right: 12px;")}
  transform: translateY(-50%);
  z-index: 2;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(4px);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: ${colors.text};
  transition: all 0.2s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #fff;
    transform: translateY(-50%) scale(1.05);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }

  ${media.mobile`
    width: 32px;
    height: 32px;
    font-size: 12px;
    left: ${({ direction }) => (direction === "left" ? "8px;" : "right: 8px;")}
  `}
`;

export const ThumbnailsWrapper = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 12px;
  overflow-x: auto;
  padding-bottom: 4px;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.primary};
    border-radius: 4px;
  }

  ${media.mobile`
    gap: 6px;
    margin-top: 8px;
  `}
`;

export const ThumbnailImage = styled.img<{ $active: boolean }>`
  width: 80px;
  height: 80px;
  object-fit: contain;
  background: #fdf3e4;
  border-radius: 8px;
  padding: 6px;
  cursor: pointer;
  border: 2px solid
    ${({ $active }) => ($active ? colors.primary : "transparent")};
  transition: all 0.2s ease;
  flex-shrink: 0;

  &:hover {
    border-color: ${colors.primaryLight};
    transform: scale(1.02);
  }

  ${media.mobile`
    width: 60px;
    height: 60px;
    padding: 4px;
  `}
`;
