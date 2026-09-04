import { useCatalogData } from "@/hooks/catalog/useCatalogData";
import { useCatalogFilters } from "@/hooks/catalog/useCatalogFilters";
import { useFavoriteToggle } from "@/hooks/catalog/useFavoriteToggle";
import { Breadcrumb, Col, Empty, Row } from "antd";
import { useCallback, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { CatalogFilters } from "../components/catalog/CatalogFilters";
import { SkeletonCardGrid } from "../components/common/SkeletonCard";
import ProductCard from "../components/product/ProductCard";
import { CATALOG_MESSAGES } from "../constants/catalog";
import {
  EmptyWrapper,
  LoaderWrapper,
  PageSubtitle,
  PageTitle,
  ProductCount,
  Wrapper,
} from "../styles/pages/Catalog.styles";

export default function CatalogPage() {
  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();

  const { categories, allProducts, favorites, setFavorites, loading } =
    useCatalogData();

  const {
    activeCategory,
    selectedCategory,
    query,
    sort,
    filteredProducts,
    setActiveCategoryId,
    setQuery,
    setSort,
    filterProducts,
  } = useCatalogFilters(categories, allProducts);

  const handleToggleFavorite = useFavoriteToggle(setFavorites);

  useEffect(() => {
    filterProducts();
  }, [filterProducts]);

  const handleCategoryChange = useCallback(
    (value: string) => {
      if (value === "all") {
        setActiveCategoryId(null);
        setSearchParams({});
        navigate("/catalog", { replace: true });
      } else {
        const id = Number(value);
        setActiveCategoryId(id);
        setSearchParams({ category: value });
      }
    },
    [setSearchParams, setActiveCategoryId],
  );

  const breadcrumbItems = useMemo(
    () => [
      { title: "Главная" },
      { title: "Каталог" },
      ...(activeCategory ? [{ title: activeCategory.name }] : []),
    ],
    [activeCategory],
  );

  const title = activeCategory ? activeCategory.name : "Каталог товаров";
  const productCount = filteredProducts.length;

  return (
    <Wrapper>
      <Breadcrumb items={breadcrumbItems} />

      <PageTitle>{title}</PageTitle>
      <PageSubtitle>
        <ProductCount>{productCount}</ProductCount> товаров
      </PageSubtitle>

      <CatalogFilters
        categories={categories}
        selectedCategory={selectedCategory}
        query={query}
        sort={sort}
        onCategoryChange={handleCategoryChange}
        onQueryChange={setQuery}
        onSortChange={setSort}
      />

      {loading ? (
        <LoaderWrapper>
          <SkeletonCardGrid count={8} />
        </LoaderWrapper>
      ) : filteredProducts.length === 0 ? (
        <EmptyWrapper>
          <Empty description={CATALOG_MESSAGES.EMPTY} />
        </EmptyWrapper>
      ) : (
        <Row gutter={[20, 20]}>
          {filteredProducts.map((product) => (
            <Col key={product.id} xs={12} sm={12} md={8} lg={6}>
              <ProductCard
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            </Col>
          ))}
        </Row>
      )}
    </Wrapper>
  );
}
