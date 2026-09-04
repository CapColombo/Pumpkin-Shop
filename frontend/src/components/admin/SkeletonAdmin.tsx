import styled from "styled-components";
import { SkeletonBase } from "../../styles/components/Skeleton.styles";
import { colors } from "../../styles/theme";

const SkeletonRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border-bottom: 1px solid ${colors.border};

  &:last-child {
    border-bottom: none;
  }
`;

const SkeletonAvatar = styled(SkeletonBase)`
  width: 44px;
  height: 44px;
  border-radius: 8px;
  flex-shrink: 0;
`;

const SkeletonText = styled(SkeletonBase)`
  height: 16px;
`;

const SkeletonTextSmall = styled(SkeletonText)`
  width: 80px;
`;

const SkeletonTextMedium = styled(SkeletonText)`
  width: 120px;
`;

const SkeletonTextLarge = styled(SkeletonText)`
  width: 180px;
`;

const SkeletonTag = styled(SkeletonBase)`
  width: 60px;
  height: 24px;
  border-radius: 4px;
`;

const SkeletonActions = styled.div`
  display: flex;
  gap: 8px;
  margin-left: auto;

  ${SkeletonBase} {
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }
`;

interface SkeletonAdminTableProps {
  rows?: number;
  columns?: ("all" | "name" | "price" | "stock" | "actions")[];
}

export const SkeletonAdminTable = ({
  rows = 5,
  columns = ["all"],
}: SkeletonAdminTableProps) => {
  const showAll = columns.includes("all");

  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <SkeletonRow key={index}>
          {(showAll || columns.includes("name")) && (
            <>
              <SkeletonAvatar />
              <SkeletonTextLarge />
            </>
          )}
          {(showAll || columns.includes("price")) && <SkeletonTextMedium />}
          {(showAll || columns.includes("stock")) && <SkeletonTag />}
          {(showAll || columns.includes("actions")) && (
            <SkeletonActions>
              <SkeletonBase />
              <SkeletonBase />
            </SkeletonActions>
          )}
        </SkeletonRow>
      ))}
    </>
  );
};

interface SkeletonPreviewGridProps {
  count?: number;
}

export const SkeletonPreviewGrid = ({
  count = 8,
}: SkeletonPreviewGridProps) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 20,
      }}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            borderRadius: 12,
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <SkeletonBase height="200px" borderRadius="0" />
          <div style={{ padding: 12 }}>
            <SkeletonBase height="16px" width="80%" />
            <SkeletonBase height="16px" width="60%" style={{ marginTop: 8 }} />
            <SkeletonBase height="20px" width="40%" style={{ marginTop: 8 }} />
          </div>
        </div>
      ))}
    </div>
  );
};
