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

export const PageTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin-top: 12px;
  margin-bottom: 4px;
  color: ${colors.text};

  ${media.mobile`
    font-size: 22px;
  `}
`;

export const PageSubtitle = styled.p`
  color: ${colors.textSecondary};
  font-size: 16px;
  margin-bottom: 0;

  ${media.mobile`
    font-size: 14px;
  `}
`;

export const ProductCount = styled.span`
  font-weight: 600;
  color: ${colors.primary};
`;

export const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin: 20px 0;

  ${media.mobile`
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  `}
`;

export const LoaderWrapper = styled.div`
  padding: 40px 0;
`;

export const EmptyWrapper = styled.div`
  padding: 60px 0;
  text-align: center;
`;
