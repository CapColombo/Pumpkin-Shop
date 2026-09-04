import styled from "styled-components";
import { media } from "../theme";

export const StyledSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 24px 0;

  ${media.tablet`
    padding: 32px 16px 0;
  `}

  ${media.mobile`
    padding: 16px 12px 0;
  `}
`;

export const BannerSlide = styled.div`
  position: relative;
  height: 380px;
  border-radius: 20px;
  overflow: hidden;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;

  ${media.tablet`
    height: 320px;
    border-radius: 16px;
  `}

  ${media.mobile`
    height: 260px;
    border-radius: 12px;
  `}
`;

export const BannerText = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 40px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.05), transparent);

  ${media.tablet`
    padding: 28px;
  `}

  ${media.mobile`
    padding: 16px;
  `}
`;

export const BannerTitle = styled.h2`
  font-size: 32px;
  font-weight: 800;
  color: #3b2418;
  margin: 0 0 6px;

  ${media.tablet`
    font-size: 26px;
  `}

  ${media.mobile`
    font-size: 20px;
  `}
`;

export const BannerSubtitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #5a3a20;
  margin: 0 0 10px;

  ${media.tablet`
    font-size: 17px;
  `}

  ${media.mobile`
    font-size: 14px;
  `}
`;

export const BannerDescription = styled.p`
  color: #5a3a20;
  margin-bottom: 18px;
  max-width: 520px;
  font-size: 15px;

  ${media.tablet`
    font-size: 14px;
    max-width: 400px;
  `}

  ${media.mobile`
    font-size: 13px;
    max-width: 100%;
    margin-bottom: 12px;
  `}
`;
