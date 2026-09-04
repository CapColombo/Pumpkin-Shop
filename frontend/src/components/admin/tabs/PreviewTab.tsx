import { Card, Spin } from "antd";
import React from "react";
import ProductCard from "../../../components/product/ProductCard";
import { Product } from "../../../types";

interface PreviewTabProps {
  products: Product[];
  loading: boolean;
  skeleton?: React.ReactNode;
}

export const PreviewTab = React.memo(
  ({ products, loading, skeleton }: PreviewTabProps) => {
    const previewProducts = products.slice(0, 8);

    if (loading) {
      return (
        <Card title="Как видят товары покупатели">
          {skeleton || (
            <div style={{ textAlign: "center", padding: 40 }}>
              <Spin size="large" />
            </div>
          )}
        </Card>
      );
    }

    return (
      <Card title="Как видят товары покупатели">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 20,
          }}
        >
          {previewProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {previewProducts.length === 0 && (
            <div
              style={{ textAlign: "center", padding: 40, gridColumn: "1 / -1" }}
            >
              Товаров пока нет
            </div>
          )}
        </div>
      </Card>
    );
  },
);

PreviewTab.displayName = "PreviewTab";
