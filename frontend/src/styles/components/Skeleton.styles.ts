import styled, { keyframes, css } from "styled-components";
import { colors, borderRadius, spacing, media } from "../theme";

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

export const shimmerAnimation = css`
  background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.8s ease-in-out infinite;
`;

const shimmerDark = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`;

export const shimmerAnimationDark = css`
  background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
  background-size: 200% 100%;
  animation: ${shimmerDark} 1.8s ease-in-out infinite;
`;

export const SkeletonBase = styled.div<{
  width?: string;
  height?: string;
  borderRadius?: string;
  isDark?: boolean;
}>`
  ${({ isDark }) => (isDark ? shimmerAnimationDark : shimmerAnimation)}
  border-radius: ${({ borderRadius: br }) => br || borderRadius.sm};
  width: ${({ width }) => width || "100%"};
  height: ${({ height }) => height || "20px"};
  flex-shrink: 0;
`;

export const SkeletonCardWrapper = styled.div<{ isDark?: boolean }>`
  background: ${({ isDark }) => (isDark ? "#1E1E1E" : "#FFFFFF")};
  border-radius: ${borderRadius.lg};
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};
`;

export const SkeletonImage = styled(SkeletonBase)`
  padding-top: 100%;
  height: 0;
  border-radius: 0;
`;

export const SkeletonContent = styled.div`
  padding: ${spacing.md};
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};

  ${media.mobile`
    padding: ${spacing.sm};
  `}
`;

export const SkeletonTitle = styled(SkeletonBase)`
  width: 80%;
  height: 18px;
`;

export const SkeletonSubtitle = styled(SkeletonBase)`
  width: 60%;
  height: 14px;
`;

export const SkeletonPrice = styled(SkeletonBase)`
  width: 40%;
  height: 24px;
`;

export const SkeletonButton = styled(SkeletonBase)`
  width: 100%;
  height: 36px;
  border-radius: ${borderRadius.md};
`;

export const SkeletonRow = styled.div<{ isDark?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  padding: ${spacing.sm} ${spacing.md};
  border-bottom: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};

  &:last-child {
    border-bottom: none;
  }

  ${media.mobile`
    gap: ${spacing.sm};
    padding: ${spacing.xs} ${spacing.sm};
  `}
`;

export const SkeletonAvatar = styled(SkeletonBase)`
  width: 44px;
  height: 44px;
  border-radius: ${borderRadius.sm};
  flex-shrink: 0;

  ${media.mobile`
    width: 36px;
    height: 36px;
  `}
`;

export const SkeletonText = styled(SkeletonBase)`
  height: 16px;
`;

export const SkeletonTextSmall = styled(SkeletonText)`
  width: 80px;
`;

export const SkeletonTextMedium = styled(SkeletonText)`
  width: 120px;
`;

export const SkeletonTextLarge = styled(SkeletonText)`
  width: 180px;
`;

export const SkeletonTag = styled(SkeletonBase)`
  width: 60px;
  height: 24px;
  border-radius: 4px;
`;

export const SkeletonActions = styled.div`
  display: flex;
  gap: ${spacing.xs};
  margin-left: auto;

  ${SkeletonBase} {
    width: 32px;
    height: 32px;
    border-radius: ${borderRadius.circle};
  }

  ${media.mobile`
    ${SkeletonBase} {
      width: 28px;
      height: 28px;
    }
  `}
`;

export const SkeletonGrid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ columns = 4 }) => columns}, 1fr);
  gap: ${spacing.md};

  ${media.tablet`
    grid-template-columns: repeat(2, 1fr);
    gap: ${spacing.sm};
  `}

  ${media.mobile`
    grid-template-columns: repeat(1, 1fr);
  `}
`;

export const SkeletonDetail = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${spacing.xl};

  ${media.tablet`
    grid-template-columns: 1fr;
    gap: ${spacing.lg};
  `}

  ${media.mobile`
    gap: ${spacing.md};
  `}
`;

export const SkeletonDetailImage = styled(SkeletonBase)`
  padding-top: 100%;
  height: 0;
  border-radius: ${borderRadius.lg};

  ${media.tablet`
    padding-top: 60%;
  `}
`;

export const SkeletonDetailContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};

  ${media.mobile`
    gap: ${spacing.sm};
  `}
`;

export const SkeletonCartItem = styled.div<{ isDark?: boolean }>`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md};
  background: ${({ isDark }) => (isDark ? "#1E1E1E" : "#FFFFFF")};
  border-radius: ${borderRadius.md};
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};
  align-items: center;

  ${media.mobile`
    flex-wrap: wrap;
    gap: ${spacing.sm};
    padding: ${spacing.sm};
  `}
`;

export const SkeletonCartImage = styled(SkeletonBase)`
  width: 80px;
  height: 80px;
  border-radius: ${borderRadius.sm};
  flex-shrink: 0;

  ${media.mobile`
    width: 60px;
    height: 60px;
  `}
`;

export const SkeletonCartInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

export const SkeletonCartActions = styled.div`
  display: flex;
  gap: ${spacing.sm};
  flex-shrink: 0;

  ${SkeletonBase} {
    width: 64px;
    height: 32px;
  }

  ${media.mobile`
    width: 100%;
    justify-content: flex-end;
  `}
`;

export const SkeletonComment = styled.div`
  display: flex;
  gap: ${spacing.md};
  padding: ${spacing.md} 0;
  border-bottom: 1px solid ${colors.border};

  &:last-child {
    border-bottom: none;
  }

  ${media.mobile`
    gap: ${spacing.sm};
    padding: ${spacing.sm} 0;
  `}
`;

export const SkeletonCommentAvatar = styled(SkeletonBase)`
  width: 48px;
  height: 48px;
  border-radius: ${borderRadius.circle};
  flex-shrink: 0;

  ${media.mobile`
    width: 36px;
    height: 36px;
  `}
`;

export const SkeletonCommentContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

export const SkeletonAdminTable = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
`;

export const SkeletonAdminHeader = styled.div`
  display: flex;
  align-items: center;
  padding: ${spacing.sm} ${spacing.md};
  gap: ${spacing.md};

  ${SkeletonBase} {
    height: 14px;
  }

  ${media.mobile`
    gap: ${spacing.sm};
    padding: ${spacing.xs} ${spacing.sm};
  `}
`;

export const SkeletonPreviewGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: ${spacing.md};

  ${media.tablet`
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: ${spacing.sm};
  `}

  ${media.mobile`
    grid-template-columns: repeat(2, 1fr);
    gap: ${spacing.sm};
  `}
`;

export const SkeletonPreviewCard = styled.div<{ isDark?: boolean }>`
  background: ${({ isDark }) => (isDark ? "#1E1E1E" : "#FFFFFF")};
  border-radius: ${borderRadius.lg};
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid
    ${({ isDark }) => (isDark ? colors.borderDark : colors.border)};
`;

export const SkeletonPreviewImage = styled(SkeletonBase)`
  padding-top: 100%;
  height: 0;
  border-radius: 0;
`;

export const SkeletonPreviewContent = styled.div`
  padding: ${spacing.sm};
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};

  ${SkeletonBase} {
    height: 14px;
  }

  ${media.mobile`
    padding: ${spacing.xs};
  `}
`;
