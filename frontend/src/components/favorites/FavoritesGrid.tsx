import { Col, Row } from "antd";
import { memo } from "react";
import { GridWrapper } from "../../styles/pages/Favorites.styles";
import { Product } from "../../types";
import ProductCard from "../product/ProductCard";

interface FavoritesGridProps {
  products: Product[];
  onToggleFavorite: (productId: number) => Promise<void>;
}

export const FavoritesGrid = memo(
  ({ products, onToggleFavorite }: FavoritesGridProps) => {
    return (
      <GridWrapper>
        <Row gutter={[20, 20]}>
          {products.map((product) => (
            <Col key={product.id} xs={12} sm={12} md={8} lg={6}>
              <ProductCard
                product={product}
                isFavorite={true}
                onToggleFavorite={onToggleFavorite}
              />
            </Col>
          ))}
        </Row>
      </GridWrapper>
    );
  },
);

FavoritesGrid.displayName = "FavoritesGrid";
