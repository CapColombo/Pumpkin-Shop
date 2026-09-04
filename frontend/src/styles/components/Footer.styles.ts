import styled from "styled-components";
import { colors, media, spacing } from "../../styles/theme";

export const FooterWrap = styled.footer`
  background: ${colors.footerBg};
  color: ${colors.footerText};
  margin-top: auto;
`;

export const Inner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;

  ${media.tablet`
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    padding: 32px 16px 20px;
  `}

  ${media.mobile`
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 24px 12px 16px;
  `}
`;

export const Col = styled.div`
  h4 {
    color: #fff;
    font-size: 16px;
    margin: 0 0 16px;
    font-weight: 700;
    letter-spacing: 0.3px;
  }

  p {
    opacity: 0.9;
    line-height: 1.6;
    margin: 0 0 12px;
    font-size: 14px;
  }

  a {
    display: block;
    color: ${colors.footerText};
    padding: 5px 0;
    opacity: 0.92;
    transition: all 0.2s ease;
    font-size: 14px;

    &:hover {
      color: #fff;
      opacity: 1;
    }
  }

  ${media.mobile`
    h4 {
      font-size: 15px;
      margin-bottom: 12px;
    }
    p {
      font-size: 13px;
    }
    a {
      font-size: 13px;
      padding: 4px 0;
    }
  `}
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 14px;
  font-size: 20px;
  margin-top: 4px;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    transition: all 0.3s ease;
    color: ${colors.footerText};
    padding: 0;

    &:hover {
      background: rgba(255, 255, 255, 0.18);
      color: #fff;
      transform: translateY(-2px);
    }
  }

  ${media.mobile`
    font-size: 18px;
    gap: 10px;
    a {
      width: 36px;
      height: 36px;
    }
  `}
`;

export const ContactLink = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;

  .anticon {
    font-size: 16px;
    opacity: 0.8;
  }
`;

export const Bottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 24px;
  font-size: 13px;
  opacity: 0.85;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;

  ${media.mobile`
    flex-direction: column;
    text-align: center;
    padding: 16px 12px;
    font-size: 12px;
    gap: 4px;
  `}
`;
