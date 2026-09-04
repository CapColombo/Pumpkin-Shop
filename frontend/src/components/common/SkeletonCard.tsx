import React from "react";
import {
  SkeletonButton,
  SkeletonCardWrapper,
  SkeletonContent,
  SkeletonImage,
  SkeletonPrice,
  SkeletonTitle,
} from "../../styles/components/Skeleton.styles";

interface SkeletonCardProps {
  count?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ count = 1 }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCardWrapper key={index}>
          <SkeletonImage />
          <SkeletonContent>
            <SkeletonTitle />
            <SkeletonTitle width="60%" />
            <SkeletonPrice />
            <SkeletonButton />
          </SkeletonContent>
        </SkeletonCardWrapper>
      ))}
    </>
  );
};

export const SkeletonCardGrid: React.FC<{ count?: number }> = ({
  count = 8,
}) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 20,
      }}
    >
      <SkeletonCard count={count} />
    </div>
  );
};
