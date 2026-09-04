import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { DEFAULT_SORT, SortOption } from "../../constants/catalog";
import { Category, Product } from "../../types";

interface UseCatalogFiltersReturn {
  activeCategory: Category | null;
  categoryId: number | null;
  selectedCategory: string;
  query: string;
  sort: SortOption;
  filteredProducts: Product[];
  activeCategoryId: number | null;
  setActiveCategoryId: (id: number | null) => void;
  setQuery: (q: string) => void;
  setSort: (s: SortOption) => void;
  filterProducts: () => void;
}

export const useCatalogFilters = (
  categories: Category[],
  allProducts: Product[],
): UseCatalogFiltersReturn => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const categoryIdParam = searchParams.get("category");

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>(DEFAULT_SORT);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  const getInitialCategoryId = (): number | null => {
    if (categories.length === 0) return null;

    if (slug) {
      const found = categories.find((c) => c.slug === slug);
      return found?.id || null;
    }
    if (categoryIdParam) {
      const found = categories.find((c) => c.id === Number(categoryIdParam));
      return found?.id || null;
    }
    return null;
  };

  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(
    getInitialCategoryId(),
  );

  useEffect(() => {
    const newId = getInitialCategoryId();
    setActiveCategoryId(newId);
  }, [slug, categoryIdParam, categories]);

  const activeCategory = useMemo(() => {
    if (categories.length === 0) return null;

    if (activeCategoryId === null) {
      return null; // "Все"
    }

    return categories.find((c) => c.id === activeCategoryId) || null;
  }, [categories, activeCategoryId]);

  const categoryId = activeCategory?.id || null;
  const selectedCategory = categoryId ? String(categoryId) : "all";

  const filterProducts = () => {
    let result = [...allProducts];

    if (categoryId) {
      result = result.filter((p) => p.categoryId === categoryId);
    }

    if (query.trim()) {
      const search = query.toLowerCase().trim();
      result = result.filter((p) => p.name.toLowerCase().includes(search));
    }

    if (sort === "popular") {
      result = result.filter((p) => p.popular);
    } else if (sort === "novelty") {
      result = result.filter((p) => p.novelty);
    } else if (sort === "cheap") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sort === "expensive") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  };

  return {
    activeCategory,
    categoryId,
    selectedCategory,
    query,
    sort,
    filteredProducts,
    activeCategoryId,
    setActiveCategoryId,
    setQuery,
    setSort,
    filterProducts,
  };
};
