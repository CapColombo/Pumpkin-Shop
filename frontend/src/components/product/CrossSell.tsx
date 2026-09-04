import { Button } from "antd";
import { memo } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Item,
  ItemImage,
  ItemName,
  ItemPrice,
  Items,
  Title,
} from "../../styles/components/CrossSell.styles";
import { Product } from "../../types";

interface CrossSellProps {
  product: Product;
  products: Product[];
  onAddToCart: (productId: number) => void;
}

export const CrossSell = memo(
  ({ product, products, onAddToCart }: CrossSellProps) => {
    const relatedProducts = products
      .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
      .slice(0, 6);

    if (relatedProducts.length === 0) return null;

    return (
      <Container>
        <Title>🛍️ С этим товаром покупают</Title>
        <Items>
          {relatedProducts.map((item) => (
            <Item key={item.id}>
              <Link to={`/product/${item.id}`}>
                <ItemImage src={item.image} alt={item.name} loading="lazy" />
                <ItemName>{item.name}</ItemName>
                <ItemPrice>{item.price.toLocaleString("ru-RU")} ₽</ItemPrice>
              </Link>
              <Button
                type="primary"
                size="small"
                onClick={() => onAddToCart(item.id)}
                style={{ marginTop: 4, fontSize: 12 }}
              >
                В корзину
              </Button>
            </Item>
          ))}
        </Items>
      </Container>
    );
  },
);

CrossSell.displayName = "CrossSell";
