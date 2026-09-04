import { Empty } from "antd";
import { memo } from "react";
import { FAVORITES_MESSAGES } from "../../constants/favorites";
import { EmptyWrapper } from "../../styles/pages/Favorites.styles";

export const FavoritesEmpty = memo(() => {
  return (
    <EmptyWrapper>
      <Empty description={FAVORITES_MESSAGES.EMPTY} />
    </EmptyWrapper>
  );
});

FavoritesEmpty.displayName = "FavoritesEmpty";
