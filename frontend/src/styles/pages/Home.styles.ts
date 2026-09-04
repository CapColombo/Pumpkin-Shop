import styled from "styled-components";
import { colors, media } from "../theme";

export const Section = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px;

  ${media.tablet`
    padding: 32px 16px;
  `}

  ${media.mobile`
    padding: 24px 12px;
  `}
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;

  ${media.mobile`
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  `}
`;

export const SectionTitle = styled.h2`
  font-size: 28px;
  font-weight: 700;
  margin: 0;
  color: ${colors.text};

  ${media.mobile`
    font-size: 22px;
  `}
`;

export const SectionSubtitle = styled.p`
  color: ${colors.textSecondary};
  font-size: 16px;
  margin: 4px 0 0;

  ${media.mobile`
    font-size: 14px;
  `}
`;

export const SectionAction = styled.div`
  flex-shrink: 0;
`;

export const LoaderWrapper = styled.div`
  padding: 20px 0;
`;
