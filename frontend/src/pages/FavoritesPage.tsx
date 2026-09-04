import { SkeletonCardGrid } from "@/components/common/SkeletonCard";
import { FavoritesEmpty, FavoritesGrid } from "@/components/favorites";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { FAVORITES_MESSAGES } from "../constants/favorites";
import { useFavoritesPage } from "../hooks/favorites";
import { useAuthStore } from "../store/authStore";
import {
  LoaderWrapper,
  PageSubtitle,
  PageTitle,
  Wrapper,
} from "../styles/pages/Favorites.styles";

export default function FavoritesPage() {
  const { isAuthenticated } = useAuthStore();

  const {
    favoriteProducts,
    loading,
    loadFavoritesWithProducts,
    handleToggleFavorite,
  } = useFavoritesPage(isAuthenticated);

  useEffect(() => {
    loadFavoritesWithProducts();
  }, [loadFavoritesWithProducts]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const isEmpty = !loading && favoriteProducts.length === 0;

  const getSubtitle = () => {
    if (loading) return FAVORITES_MESSAGES.LOADING;
    if (favoriteProducts.length > 0) {
      return FAVORITES_MESSAGES.ITEMS_COUNT(favoriteProducts.length);
    }
    return FAVORITES_MESSAGES.EMPTY_SUBTITLE;
  };

  return (
    <Wrapper>
      <PageTitle>Избранное</PageTitle>
      <PageSubtitle>{getSubtitle()}</PageSubtitle>

      {loading ? (
        <LoaderWrapper>
          <SkeletonCardGrid count={8} />
        </LoaderWrapper>
      ) : isEmpty ? (
        <FavoritesEmpty />
      ) : (
        <FavoritesGrid
          products={favoriteProducts}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </Wrapper>
  );
}
