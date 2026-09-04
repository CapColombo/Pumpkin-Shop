import styled from "styled-components";
import { colors, media } from "../theme";

export const Wrapper = styled.div`
  max-width: 440px;
  margin: 60px auto;
  padding: 0 24px;

  ${media.mobile`
    margin: 40px auto;
    padding: 0 16px;
  `}
`;

export const Header = styled.div`
  text-align: center;
  margin-bottom: 16px;

  h2 {
    margin-bottom: 4px;
  }
`;

export const DemoText = styled.p`
  color: ${colors.textSecondary};
  font-size: 13px;
  margin-bottom: 0;
`;
