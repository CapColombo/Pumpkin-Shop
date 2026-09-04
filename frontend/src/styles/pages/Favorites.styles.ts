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
  margin-bottom: 4px;
  color: ${colors.text};

  ${media.mobile`
    font-size: 22px;
  `}
`;

export const PageSubtitle = styled.p`
  color: ${colors.textSecondary};
  font-size: 16px;
  margin-bottom: 28px;

  ${media.mobile`
    font-size: 14px;
    margin-bottom: 20px;
  `}
`;

export const LoaderWrapper = styled.div`
  padding: 40px 0;
`;

export const EmptyWrapper = styled.div`
  padding: 60px 0;
  text-align: center;
`;

export const GridWrapper = styled.div`
  margin-top: 8px;
`;
