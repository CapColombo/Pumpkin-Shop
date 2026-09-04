import styled from "styled-components";
import { glassmorphism, glassmorphismDark, colors } from "../theme";

export const GlassContainer = styled.div`
  ${glassmorphism()}
  border-radius: 16px;
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const GlassContainerDark = styled.div`
  ${glassmorphismDark()}
  border-radius: 16px;
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const GlassCard = styled.div<{ isDark?: boolean }>`
  ${({ isDark }) => (isDark ? glassmorphismDark() : glassmorphism())}
  border-radius: 16px;
  padding: 24px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(217, 122, 43, 0.15);
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const GlassModalContent = styled.div<{ isDark?: boolean }>`
  ${({ isDark }) => (isDark ? glassmorphismDark(20) : glassmorphism(20))}
  border-radius: 16px;
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
    border-radius: 12px;
  }
`;
