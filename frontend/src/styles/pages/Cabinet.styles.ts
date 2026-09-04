import { Button } from "antd";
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
  margin-bottom: 8px;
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

export const AvatarWrapper = styled.div`
  text-align: center;
`;

export const AvatarName = styled.h3`
  margin: 12px 0 4px;
  font-size: 18px;
`;

export const AvatarEmail = styled.p`
  color: ${colors.textSecondary};
  margin-bottom: 8px;
`;

export const LoaderWrapper = styled.div`
  text-align: center;
  padding: 40px;
`;

export const SaveButton = styled(Button)`
  margin-top: 8px;
  min-width: 160px;
`;
