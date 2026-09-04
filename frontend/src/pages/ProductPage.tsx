import { Breadcrumb, Col, message, Row, Spin } from "antd";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CrossSell } from "../components/product/CrossSell";
import { ProductGallery } from "../components/product/ProductGallery";
import { ProductInfo } from "../components/product/ProductInfo";
import { ProductNotFound } from "../components/product/ProductNotFound";
import { PRODUCT_MESSAGES } from "../constants/product";
import { useProduct } from "../hooks/product/useProduct";
import { useProductGallery } from "../hooks/product/useProductGallery";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import { useFavoritesStore } from "../store/favoritesStore";
import { LoaderWrapper, Wrapper } from "../styles/pages/Product.styles";

export default function ProductPage() {
  const { product, loading } = useProduct();
  const add = useCartStore((s) => s.add);
  const { isAuthenticated } = useAuthStore();
  const { isFavorite, toggleFavorite, loadFavorites } = useFavoritesStore();

  const [quantity, setQuantity] = useState(1);

  const {
    images,
    currentImageIndex,
    hasMultipleImages,
    handlePrevImage,
    handleNextImage,
    handleThumbnailClick,
  } = useProductGallery(product?.images);

  const availableQuantity = product?.quantity ?? 0;
  const isOutOfStock = !product?.inStock || availableQuantity <= 0;

  const isProductFavorite = product ? isFavorite(product.id) : false;

  const discount = product?.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
    }
  }, [isAuthenticated, loadFavorites]);

  const handleAddToCart = useCallback(() => {
    if (!product) return;

    if (isOutOfStock) {
      message.warning(PRODUCT_MESSAGES.OUT_OF_STOCK);
      return;
    }

    if (quantity > availableQuantity) {
      message.warning(PRODUCT_MESSAGES.NOT_ENOUGH_STOCK(availableQuantity));
      return;
    }

    add(product, quantity);
    message.success(
      PRODUCT_MESSAGES.ADD_TO_CART_SUCCESS(product.name, quantity),
    );
  }, [product, quantity, add, isOutOfStock, availableQuantity]);

  const handleToggleFavorite = useCallback(async () => {
    if (!isAuthenticated) {
      message.warning(PRODUCT_MESSAGES.FAVORITE_WARNING);
      return;
    }

    if (!product) return;

    try {
      await toggleFavorite(product.id);
      message.success(
        isFavorite(product.id)
          ? PRODUCT_MESSAGES.FAVORITE_ADDED
          : PRODUCT_MESSAGES.FAVORITE_REMOVED,
      );
    } catch {
      message.error("Ошибка при обновлении избранного");
    }
  }, [isAuthenticated, product, toggleFavorite, isFavorite]);

  const handleQuantityChange = useCallback((value: number | null) => {
    setQuantity(value || 1);
  }, []);

  const breadcrumbItems = useMemo(
    () => [
      { title: <Link to="/">Главная</Link> },
      { title: <Link to="/catalog">Каталог</Link> },
      { title: product?.name || "Товар" },
    ],
    [product],
  );

  if (loading) {
    return (
      <Wrapper>
        <LoaderWrapper>
          <Spin size="large" />
        </LoaderWrapper>
      </Wrapper>
    );
  }

  if (!product) {
    return (
      <Wrapper>
        <ProductNotFound />
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Breadcrumb items={breadcrumbItems} />

      <Row gutter={[40, 24]} style={{ marginTop: 20 }}>
        <Col xs={24} md={12}>
          <ProductGallery
            images={images}
            currentImageIndex={currentImageIndex}
            hasMultipleImages={hasMultipleImages}
            productName={product.name}
            onPrev={handlePrevImage}
            onNext={handleNextImage}
            onThumbnailClick={handleThumbnailClick}
          />
        </Col>

        <Col xs={24} md={12}>
          <ProductInfo
            product={product}
            quantity={quantity}
            isOutOfStock={isOutOfStock}
            isFavorite={isProductFavorite}
            availableQuantity={availableQuantity}
            discount={discount}
            onQuantityChange={handleQuantityChange}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
          />
        </Col>
      </Row>

      <CrossSell
        product={product}
        products={[]}
        onAddToCart={(productId) => {
          message.success(PRODUCT_MESSAGES.CROSS_SELL_SUCCESS(productId));
        }}
      />
    </Wrapper>
  );
}
