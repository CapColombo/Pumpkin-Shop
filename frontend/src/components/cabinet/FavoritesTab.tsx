import React, { memo } from "react";
import { Row, Col, Empty, Spin } from "antd";
import ProductCard from "../product/ProductCard";
import { Product } from "../../types";
import { LoaderWrapper } from "../../styles/pages/Cabinet.styles";

interface FavoritesTabProps {
  products: Product[];
  loading: boolean;
}

export const FavoritesTab = memo(({ products, loading }: FavoritesTabProps) => {
  if (loading) {
    return (
      <LoaderWrapper>
        <Spin size="large" />
      </LoaderWrapper>
    );
  }

  if (products.length === 0) {
    return <Empty description="В избранном пока пусто" />;
  }

  return (
    <Row gutter={[20, 20]}>
      {products.map((product) => (
        <Col key={product.id} xs={12} sm={12} md={8} lg={6}>
          <ProductCard product={product} />
        </Col>
      ))}
    </Row>
  );
});

FavoritesTab.displayName = "FavoritesTab";
