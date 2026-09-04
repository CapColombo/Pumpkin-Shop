import { Typography } from "antd";
import styled from "styled-components";
import { colors, glassmorphism, media } from "../theme";

export const Container = styled.div`
  margin-top: 40px;
  padding: 20px;
  ${glassmorphism(8)}
  border-radius: 16px;

  ${media.mobile`
    padding: 14px;
    margin-top: 28px;
  `}
`;

export const Title = styled(Typography.Text)`
  display: block;
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 16px;
  color: ${colors.textSecondary};

  ${media.mobile`
    font-size: 14px;
    margin-bottom: 12px;
  `}
`;

export const Items = styled.div`
  display: flex;
  gap: 16px;
  overflow-x: auto;
  padding-bottom: 8px;

  &::-webkit-scrollbar {
    height: 4px;
  }

  &::-webkit-scrollbar-track {
    background: ${colors.border};
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.primary};
    border-radius: 4px;
  }

  ${media.mobile`
    gap: 10px;
  `}
`;

export const Item = styled.div`
  flex: 0 0 120px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }

  ${media.mobile`
    flex: 0 0 100px;
  `}
`;

export const ItemImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: contain;
  background: #fdf3e4;
  border-radius: 10px;
  padding: 8px;
  margin-bottom: 4px;

  ${media.mobile`
    width: 64px;
    height: 64px;
    padding: 6px;
  `}
`;

export const ItemName = styled(Typography.Text)`
  display: block;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.mobile`
    font-size: 11px;
  `}
`;

export const ItemPrice = styled(Typography.Text)`
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: ${colors.primary};

  ${media.mobile`
    font-size: 12px;
  `}
`;
