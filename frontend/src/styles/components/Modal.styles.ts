import styled, { css, keyframes } from "styled-components";
import {
  colors,
  shadows,
  borderRadius,
  spacing,
  media,
  glassmorphism,
  glassmorphismDark,
} from "../theme";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const ModalOverlay = styled.div<{ isOpen: boolean }>`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.md};
  animation: ${fadeIn} 0.25s ease forwards;
  opacity: ${({ isOpen }) => (isOpen ? 1 : 0)};
  visibility: ${({ isOpen }) => (isOpen ? "visible" : "hidden")};
  transition:
    opacity 0.25s ease,
    visibility 0.25s ease;

  ${media.mobile`
    padding: ${spacing.sm};
    align-items: flex-end;
  `}
`;

export const ModalContainer = styled.div<{
  isOpen: boolean;
  isDark?: boolean;
  size?: "small" | "medium" | "large" | "full";
}>`
  ${({ isDark }) =>
    isDark ? glassmorphismDark(20, 0.15) : glassmorphism(20, 0.2)}
  background: ${({ isDark }) =>
    isDark ? "rgba(30, 30, 30, 0.85)" : "rgba(255, 255, 255, 0.85)"};
  border-radius: ${borderRadius.xl};
  padding: 0;
  max-height: 90vh;
  max-width: 95vw;
  width: 100%;
  overflow: hidden;
  animation: ${slideDown} 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  box-shadow: ${shadows.xl};
  border: 1px solid rgba(255, 255, 255, 0.15);

  ${({ size = "medium" }) => {
    switch (size) {
      case "small":
        return css`
          max-width: 420px;
        `;
      case "large":
        return css`
          max-width: 720px;
        `;
      case "full":
        return css`
          max-width: 95vw;
          height: 90vh;
        `;
      default:
        return css`
          max-width: 560px;
        `;
    }
  }}

  ${media.tablet`
    ${({ size = "medium" }) => {
      if (size === "full") {
        return css`
          max-width: 100vw;
          height: 100vh;
          max-height: 100vh;
          border-radius: 0;
        `;
      }
      return css`
        max-width: 90vw;
      `;
    }}
  `}

  ${media.mobile`
    max-width: 100vw;
    max-height: 95vh;
    border-radius: ${borderRadius.lg} ${borderRadius.lg} 0 0;
    animation: ${slideUp} 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    margin-top: auto;
  `}
`;

export const ModalHeader = styled.div<{ isDark?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${spacing.lg} ${spacing.xl} ${spacing.md};
  border-bottom: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};

  ${media.mobile`
    padding: ${spacing.md} ${spacing.md} ${spacing.sm};
  `}
`;

export const ModalTitle = styled.h2<{ isDark?: boolean }>`
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: ${({ isDark }) => (isDark ? colors.textLight : colors.text)};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};

  ${media.mobile`
    font-size: 17px;
  `}
`;

export const ModalCloseButton = styled.button<{ isDark?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: ${({ isDark }) => (isDark ? colors.textLight : colors.textSecondary)};
  font-size: 24px;
  cursor: pointer;
  border-radius: ${borderRadius.circle};
  transition: all 0.2s ease;

  &:hover {
    background: rgba(217, 122, 43, 0.1);
    color: ${colors.primary};
    transform: rotate(90deg);
  }

  ${media.mobile`
    width: 32px;
    height: 32px;
    font-size: 20px;
  `}
`;

export const ModalBody = styled.div`
  padding: ${spacing.xl};
  overflow-y: auto;
  max-height: calc(90vh - 140px);

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: ${colors.primary};
    border-radius: 4px;
  }

  ${media.tablet`
    padding: ${spacing.lg};
  `}

  ${media.mobile`
    padding: ${spacing.md};
    max-height: calc(80vh - 120px);
  `}
`;

export const ModalFooter = styled.div<{ isDark?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${spacing.sm};
  padding: ${spacing.md} ${spacing.xl} ${spacing.lg};
  border-top: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};

  ${media.mobile`
    padding: ${spacing.sm} ${spacing.md} ${spacing.md};
    flex-wrap: wrap;
    justify-content: stretch;

    > * {
      flex: 1;
      min-width: 80px;
    }
  `}
`;

export const ConfirmModal = styled(ModalContainer)`
  border-top: 4px solid ${colors.danger};
`;

export const SuccessModal = styled(ModalContainer)`
  border-top: 4px solid ${colors.success};
`;

export const MobileDrawer = styled(ModalContainer)`
  ${media.mobile`
    border-radius: ${borderRadius.lg} ${borderRadius.lg} 0 0;
    max-height: 85vh;
    margin-top: auto;
    animation: ${slideUp} 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  `}
`;

export const ModalLoader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${spacing.xxxl};

  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid ${colors.border};
    border-top-color: ${colors.primary};
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;

export const GlassModal = styled(ModalContainer)`
  ${({ isDark }) =>
    isDark ? glassmorphismDark(25, 0.15) : glassmorphism(25, 0.2)}
  backdrop-filter: blur(25px);
  -webkit-backdrop-filter: blur(25px);
`;
