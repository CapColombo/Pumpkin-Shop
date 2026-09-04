import styled from "styled-components";
import { colors, media } from "../theme";

export const CallForm = styled.div`
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: 18px;
  padding: 36px;
  box-shadow: 0 8px 30px rgba(217, 122, 43, 0.08);

  ${media.mobile`
    padding: 24px;
  `}
`;

export const FormTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 8px;
  color: ${colors.text};

  ${media.mobile`
    font-size: 18px;
  `}
`;

export const FormDescription = styled.p`
  color: ${colors.textSecondary};
  margin-bottom: 20px;
`;

export const MapWrap = styled.div`
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid ${colors.border};
  height: 100%;
  min-height: 380px;

  iframe {
    width: 100%;
    height: 100%;
    min-height: 380px;
    border: 0;
  }

  ${media.mobile`
    min-height: 280px;
    iframe {
      min-height: 280px;
    }
  `}
`;
