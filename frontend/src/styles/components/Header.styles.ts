import { Button } from "antd";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { colors, media } from "../../styles/theme";

export const HeaderWrap = styled.header`
  background: ${colors.headerBg};
  border-bottom: 1px solid ${colors.border};
  position: sticky;
  top: 0;
  z-index: 100;
  transition:
    background-color 0.3s ease,
    border-color 0.3s ease;

  body.dark-mode & {
    background: ${colors.headerBgDark};
    border-color: ${colors.borderDark};
  }
`;

export const TopBar = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 8px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 32px;
  font-size: 13px;
  color: ${colors.textSecondary};
  border-bottom: 1px solid ${colors.border};
  transition:
    color 0.3s ease,
    border-color 0.3s ease;

  body.dark-mode & {
    color: ${colors.textSecondaryDark};
    border-color: ${colors.borderDark};
  }

  ${media.tablet`
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px 16px;
  `}

  ${media.mobile`
    display: none;
  `}
`;

export const TopLeft = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;

  a {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: ${colors.textSecondary};
    transition: color 0.2s ease;

    &:hover {
      color: ${colors.primary};
    }
  }

  body.dark-mode & a {
    color: ${colors.textSecondaryDark};
    &:hover {
      color: ${colors.primary};
    }
  }

  ${media.tablet`
    gap: 14px;
    font-size: 12px;
  `}
`;

export const Socials = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  a {
    font-size: 16px;
    color: ${colors.textSecondary};
    transition: all 0.2s ease;

    &:hover {
      color: ${colors.primary};
      transform: translateY(-1px);
    }
  }

  body.dark-mode & a {
    color: ${colors.textSecondaryDark};
    &:hover {
      color: ${colors.primary};
    }
  }

  ${media.tablet`
    gap: 10px;
    a {
      font-size: 14px;
    }
  `}
`;

export const ThemeToggle = styled.button<{ $isDark: boolean }>`
  background: ${({ $isDark }) =>
    $isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)"};
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 16px;
  color: ${({ $isDark }) => ($isDark ? "#F5F5F5" : "#2D2D2D")};
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
    background: ${({ $isDark }) =>
      $isDark ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)"};
  }
`;

export const MainBar = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  gap: 24px;

  ${media.tablet`
    padding: 10px 16px;
    gap: 16px;
  `}

  ${media.mobile`
    padding: 8px 12px;
    gap: 12px;
  `}
`;

export const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 24px;
  font-weight: 800;
  color: ${colors.primaryDark};
  flex-shrink: 0;
  transition: color 0.2s ease;

  img {
    height: 38px;
  }
  span {
    color: ${colors.primaryDark};
  }
  &:hover {
    color: ${colors.primary};
  }

  body.dark-mode & {
    color: ${colors.primaryLight};
    span {
      color: ${colors.primaryLight};
    }
  }

  ${media.tablet`
    font-size: 20px;
    img {
      height: 32px;
    }
  `}

  ${media.mobile`
    font-size: 16px;
    gap: 6px;
    img {
      height: 28px;
    }
  `}
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  flex-wrap: wrap;

  ${media.tablet`
    display: none;
  `}
`;

export const NavLink = styled(Link)`
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: 500;
  color: ${colors.text};
  font-size: 15px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.6);
    color: ${colors.primary};
  }
  &.active {
    color: ${colors.primary};
    background: rgba(255, 255, 255, 0.4);
  }

  body.dark-mode & {
    color: ${colors.textLight};
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      color: ${colors.primary};
    }
  }
`;

export const RightActions = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  flex-shrink: 0;

  ${media.mobile`
    gap: 2px;
  `}
`;

export const ActionBtn = styled(Link)`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 10px;
  color: ${colors.text};
  font-weight: 500;
  border: 1px solid transparent;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.6);
    color: ${colors.primary};
    border-color: ${colors.border};
  }

  .ant-badge {
    line-height: 1;
  }

  body.dark-mode & {
    color: ${colors.textLight};
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      color: ${colors.primary};
      border-color: ${colors.borderDark};
    }
  }

  ${media.tablet`
    padding: 6px 10px;
    font-size: 13px;
  `}

  ${media.mobile`
    padding: 4px 8px;
    font-size: 12px;
    gap: 4px;
    span:not(.ant-badge) {
      display: none;
    }
  `}
`;

export const Hamburger = styled(Button)`
  display: none;

  ${media.tablet`
    display: inline-flex;
    align-items: center;
    justify-content: center;
  `}
`;

export const DrawerNav = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  a {
    padding: 12px 8px;
    font-size: 16px;
    color: ${colors.text};
    border-radius: 8px;
    transition: all 0.2s ease;

    &:hover {
      background: rgba(217, 122, 43, 0.08);
      color: ${colors.primary};
    }
  }

  body.dark-mode & a {
    color: ${colors.textLight};
    &:hover {
      background: rgba(217, 122, 43, 0.15);
      color: ${colors.primary};
    }
  }

  .theme-toggle-btn {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid ${colors.border};

    body.dark-mode & {
      border-top-color: ${colors.borderDark};
    }
  }
`;
