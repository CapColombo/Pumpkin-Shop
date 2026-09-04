import { Button, Col, Row } from "antd";
import { memo } from "react";
import { Link } from "react-router-dom";
import { HOME_MESSAGES, HOME_PRODUCTS_LIMIT } from "../../constants/home";
import {
  LoaderWrapper,
  Section,
  SectionAction,
  SectionHeader,
  SectionSubtitle,
  SectionTitle,
} from "../../styles/pages/Home.styles";
import { Product } from "../../types";
import { SkeletonCardGrid } from "../common/SkeletonCard";
import ProductCard from "../product/ProductCard";

interface PopularProductsProps {
  products: Product[];
  loading: boolean;
  isFavorite: (id: number) => boolean;
  onToggleFavorite: (id: number) => Promise<void>;
}

export const PopularProducts = memo(
  ({
    products,
    loading,
    isFavorite,
    onToggleFavorite,
  }: PopularProductsProps) => {
    const displayProducts = products.slice(0, HOME_PRODUCTS_LIMIT);

    return (
      <Section>
        <SectionHeader>
          <div>
            <SectionTitle>{HOME_MESSAGES.POPULAR_TITLE}</SectionTitle>
            <SectionSubtitle>{HOME_MESSAGES.POPULAR_SUBTITLE}</SectionSubtitle>
          </div>
          <SectionAction>
            <Link to="/catalog">
              <Button type="primary">{HOME_MESSAGES.CATALOG_BUTTON}</Button>
            </Link>
          </SectionAction>
        </SectionHeader>

        {loading ? (
          <LoaderWrapper>
            <SkeletonCardGrid count={8} />
          </LoaderWrapper>
        ) : (
          <Row gutter={[20, 20]}>
            {displayProducts.map((product) => (
              <Col key={product.id} xs={12} sm={12} md={8} lg={6}>
                <ProductCard
                  product={product}
                  isFavorite={isFavorite(product.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              </Col>
            ))}
          </Row>
        )}
      </Section>
    );
  },
);

PopularProducts.displayName = "PopularProducts";
