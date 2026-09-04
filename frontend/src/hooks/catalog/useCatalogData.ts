import { useEffect, useState } from "react";
import { categoriesApi, favoritesApi, productsApi } from "../../api";
import { Category, Product } from "../../types";

interface UseCatalogDataReturn {
  categories: Category[];
  allProducts: Product[];
  favorites: number[];
  setFavorites: React.Dispatch<React.SetStateAction<number[]>>;
  loading: boolean;
  loadData: () => Promise<void>;
}

export const useCatalogData = (): UseCatalogDataReturn => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [categoriesData, productsData, favoritesData] = await Promise.all([
        categoriesApi.list(),
        productsApi.list(),
        favoritesApi.list().catch(() => []),
      ]);

      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      setAllProducts(Array.isArray(productsData) ? productsData : []);

      const ids = (favoritesData || []).map((item) => item.productId);
      setFavorites(ids);
    } catch {
      setCategories([]);
      setAllProducts([]);
      setFavorites([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    categories,
    allProducts,
    favorites,
    setFavorites,
    loading,
    loadData,
  };
};
