import styled from "styled-components";
import { colors, media } from "../../styles/theme";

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

export const AdminBadge = styled.div`
  display: inline-block;
  background: ${colors.primary};
  color: #fff;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 13px;
  margin-bottom: 12px;
`;

export const PageHeader = styled.div`
  margin-bottom: 24px;
  ${media.mobile`
    margin-bottom: 16px;
  `}
`;

export const PageTitle = styled.h1`
  margin-top: 4px;
  font-size: 28px;
  font-weight: 700;
  color: ${colors.text};
  ${media.tablet`
    font-size: 24px;
  `}
  ${media.mobile`
    font-size: 20px;
  `}
`;

export const PageSubtitle = styled.p`
  color: ${colors.textSecondary};
  font-size: 16px;
  margin: 4px 0 0;
  ${media.mobile`
    font-size: 14px;
  `}
`;
