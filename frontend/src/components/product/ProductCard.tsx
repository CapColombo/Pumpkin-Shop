import {
  EyeOutlined,
  HeartFilled,
  HeartOutlined,
  LeftOutlined,
  RightOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import { Button, message, Tag, Tooltip } from "antd";
import React, { memo, useCallback, useState } from "react";
import { useAuthStore } from "../../store/authStore";
import { useCartStore } from "../../store/cartStore";
import {
  ButtonWrapper,
  CardWrapper,
  CarouselArrow,
  CurrentPrice,
  FavoriteButton,
  ImageWrapper,
  OldPriceText,
  PriceRow,
  ProductName,
  QuickViewButton,
  StockBadge,
  StyledCard,
  TagsContainer,
} from "../../styles/components/ProductCard.styles";
import { Product } from "../../types";

interface ProductCardProps {
  product: Product;
  isFavorite?: boolean;
  onToggleFavorite?: (productId: number) => void;
  showActions?: boolean;
  className?: string;
}

export const ProductCard = memo(
  ({
    product,
    isFavorite = false,
    onToggleFavorite,
    showActions = true,
    className,
  }: ProductCardProps) => {
    const user = useAuthStore((s) => s.user);
    const addToCart = useCartStore((s) => s.add);
    const [favorite, setFavorite] = useState(isFavorite);
    const [addingToCart, setAddingToCart] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const images = product.images?.length
      ? product.images
      : ["/images/placeholder.jpg"];
    const hasMultipleImages = images.length > 1;

    const discount = product.oldPrice
      ? Math.round(
          ((product.oldPrice - product.price) / product.oldPrice) * 100,
        )
      : 0;

    const availableQuantity = product.quantity ?? 0;
    const isOutOfStock = !product.inStock || availableQuantity <= 0;

    const handleToggleFavorite = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user) {
          message.warning("Войдите, чтобы добавить в избранное");
          return;
        }

        const newState = !favorite;
        setFavorite(newState);
        onToggleFavorite?.(product.id);
        message.success(
          newState ? "Добавлено в избранное" : "Удалено из избранного",
        );
      },
      [favorite, onToggleFavorite, product.id, user],
    );

    const handleAddToCart = useCallback(
      async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isOutOfStock) {
          message.warning("Товара нет в наличии");
          return;
        }

        setAddingToCart(true);
        try {
          addToCart(product, 1);
          message.success("Товар добавлен в корзину");
        } catch {
          message.error("Не удалось добавить товар");
        } finally {
          setAddingToCart(false);
        }
      },
      [addToCart, product, isOutOfStock],
    );

    const handlePrevImage = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) =>
          prev > 0 ? prev - 1 : images.length - 1,
        );
      },
      [images.length],
    );

    const handleNextImage = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setCurrentImageIndex((prev) =>
          prev < images.length - 1 ? prev + 1 : 0,
        );
      },
      [images.length],
    );

    const stockLabel = isOutOfStock
      ? "Нет в наличии"
      : `В наличии (${availableQuantity} шт.)`;

    const buttonLabel = isOutOfStock
      ? "Нет в наличии"
      : `В корзину${availableQuantity > 0 ? ` (осталось ${availableQuantity})` : ""}`;

    return (
      <CardWrapper className={className}>
        <TagsContainer>
          {product.novelty && (
            <Tag color="blue" style={{ background: "#1890FF", color: "#fff" }}>
              🆕 Новинка
            </Tag>
          )}
          {discount > 0 && (
            <Tag color="red" style={{ background: "#ff4d4f", color: "#fff" }}>
              🔥 -{discount}%
            </Tag>
          )}
          {product.popular && (
            <Tag color="gold" style={{ background: "#faad14", color: "#fff" }}>
              ⭐ Хит
            </Tag>
          )}
          {isOutOfStock && (
            <Tag
              color="default"
              style={{ background: "#8c8c8c", color: "#fff" }}
            >
              Нет в наличии
            </Tag>
          )}
        </TagsContainer>

        <Tooltip
          title={favorite ? "Удалить из избранного" : "Добавить в избранное"}
        >
          <FavoriteButton
            $isFavorite={favorite}
            icon={favorite ? <HeartFilled /> : <HeartOutlined />}
            onClick={handleToggleFavorite}
          />
        </Tooltip>

        <StyledCard
          hoverable={false}
          cover={
            <ImageWrapper to={`/product/${product.slug}`}>
              {hasMultipleImages && (
                <CarouselArrow
                  direction="left"
                  onClick={handlePrevImage}
                  aria-label="Предыдущее изображение"
                >
                  <LeftOutlined />
                </CarouselArrow>
              )}

              <img
                src={images[currentImageIndex]}
                alt={product.name}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/images/placeholder.jpg";
                }}
              />

              {hasMultipleImages && (
                <CarouselArrow
                  direction="right"
                  onClick={handleNextImage}
                  aria-label="Следующее изображение"
                >
                  <RightOutlined />
                </CarouselArrow>
              )}

              {hasMultipleImages && (
                <div
                  style={{
                    position: "absolute",
                    bottom: 8,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    gap: 4,
                    zIndex: 2,
                    background: "rgba(0,0,0,0.3)",
                    padding: "2px 8px",
                    borderRadius: 12,
                  }}
                >
                  {images.map((_, index) => (
                    <span
                      key={index}
                      style={{
                        display: "inline-block",
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background:
                          index === currentImageIndex
                            ? "#fff"
                            : "rgba(255,255,255,0.4)",
                        transition: "all 0.3s ease",
                      }}
                    />
                  ))}
                </div>
              )}

              <QuickViewButton icon={<EyeOutlined />} size="small">
                Быстрый просмотр
              </QuickViewButton>
            </ImageWrapper>
          }
        >
          <ProductName to={`/product/${product.id}`}>
            {product.name}
          </ProductName>

          <StockBadge $inStock={!isOutOfStock}>{stockLabel}</StockBadge>

          <PriceRow>
            <CurrentPrice>
              {product.price.toLocaleString("ru-RU")} ₽
            </CurrentPrice>
            {product.oldPrice && (
              <OldPriceText>
                {product.oldPrice.toLocaleString("ru-RU")} ₽
              </OldPriceText>
            )}
          </PriceRow>

          {showActions && (
            <ButtonWrapper>
              <Button
                type="primary"
                block
                icon={<ShoppingCartOutlined />}
                disabled={isOutOfStock || addingToCart}
                loading={addingToCart}
                onClick={handleAddToCart}
              >
                {buttonLabel}
              </Button>
            </ButtonWrapper>
          )}
        </StyledCard>
      </CardWrapper>
    );
  },
);

ProductCard.displayName = "ProductCard";
export default ProductCard;
