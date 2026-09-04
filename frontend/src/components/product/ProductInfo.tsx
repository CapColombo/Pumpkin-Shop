import { HeartOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { Button, InputNumber, Tag } from "antd";
import { memo } from "react";
import {
  ActionsRow,
  CurrentPrice,
  Description,
  InfoBlock,
  OldPrice,
  PriceRow,
  ProductTitle,
  StockStatus,
  TagsWrapper,
} from "../../styles/pages/Product.styles";
import { Product } from "../../types";

interface ProductInfoProps {
  product: Product;
  quantity: number;
  isOutOfStock: boolean;
  isFavorite: boolean;
  availableQuantity: number;
  discount: number;
  onQuantityChange: (value: number | null) => void;
  onAddToCart: () => void;
  onToggleFavorite: () => void;
}

export const ProductInfo = memo(
  ({
    product,
    quantity,
    isOutOfStock,
    isFavorite,
    availableQuantity,
    discount,
    onQuantityChange,
    onAddToCart,
    onToggleFavorite,
  }: ProductInfoProps) => {
    const stockLabel = isOutOfStock
      ? "❌ Нет в наличии"
      : `✅ В наличии (${availableQuantity} шт.)`;

    return (
      <InfoBlock>
        <TagsWrapper>
          {product.novelty && <Tag color="blue">🆕 Новинка</Tag>}
          {discount > 0 && <Tag color="red">🔥 -{discount}%</Tag>}
          {product.popular && <Tag color="gold">⭐ Хит</Tag>}
        </TagsWrapper>

        <ProductTitle>{product.name}</ProductTitle>

        <PriceRow>
          <CurrentPrice>{product.price.toLocaleString("ru-RU")} ₽</CurrentPrice>
          {product.oldPrice && (
            <OldPrice>{product.oldPrice.toLocaleString("ru-RU")} ₽</OldPrice>
          )}
        </PriceRow>

        <Description>{product.description}</Description>

        <StockStatus $inStock={!isOutOfStock}>{stockLabel}</StockStatus>

        <ActionsRow>
          <InputNumber
            min={1}
            max={isOutOfStock ? 0 : availableQuantity}
            value={quantity}
            onChange={onQuantityChange}
            size="large"
            style={{ width: 80 }}
            disabled={isOutOfStock}
          />

          <Button
            type="primary"
            size="large"
            icon={<ShoppingCartOutlined />}
            disabled={isOutOfStock}
            onClick={onAddToCart}
          >
            {isOutOfStock ? "Нет в наличии" : "Добавить в корзину"}
          </Button>

          <Button
            size="large"
            icon={<HeartOutlined />}
            onClick={onToggleFavorite}
            danger={isFavorite}
            type={isFavorite ? "primary" : "default"}
          >
            {isFavorite ? "В избранном" : "В избранное"}
          </Button>
        </ActionsRow>

        {!isOutOfStock && (
          <div style={{ marginTop: 12, color: "#888", fontSize: 14 }}>
            Доступно: {availableQuantity} шт.
          </div>
        )}
      </InfoBlock>
    );
  },
);

ProductInfo.displayName = "ProductInfo";
