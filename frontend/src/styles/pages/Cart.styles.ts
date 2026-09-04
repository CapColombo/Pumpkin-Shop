import { Card } from "antd";
import { Link } from "react-router-dom";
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

export const EmptyWrapper = styled.div`
  text-align: center;
  padding: 60px;

  ${media.mobile`
    padding: 40px 20px;
  `}
`;

export const CartGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 24px;
  align-items: start;

  ${media.tablet`
    grid-template-columns: 1fr;
    gap: 16px;
  `}
`;

export const SummaryWrapper = styled(Card)`
  position: sticky;
  top: 20px;

  ${media.tablet`
    position: static;
  `}
`;

export const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 20px;
  font-weight: 700;
  margin: 8px 0;
`;

export const TotalPrice = styled.span`
  color: ${colors.primary};
  font-size: 24px;
`;

export const ContinueLink = styled(Link)`
  display: block;
  text-align: center;
  margin-top: 12px;
  color: ${colors.textSecondary};
  transition: color 0.2s ease;

  &:hover {
    color: ${colors.primary};
  }
`;
