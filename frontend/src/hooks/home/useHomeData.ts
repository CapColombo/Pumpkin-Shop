import { useCallback, useEffect, useState } from "react";
import { bannersApi, productsApi } from "../../api";
import { Banner, Product } from "../../types";

interface UseHomeDataReturn {
  banners: Banner[];
  products: Product[];
  loading: boolean;
  loadData: () => Promise<void>;
}

export const useHomeData = (): UseHomeDataReturn => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [bannersData, productsData] = await Promise.all([
        bannersApi.list(),
        productsApi.list({ popular: "true" }),
      ]);

      setBanners(Array.isArray(bannersData) ? bannersData : []);
      setProducts(Array.isArray(productsData) ? productsData : []);
    } catch {
      setBanners([]);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    banners,
    products,
    loading,
    loadData,
  };
};
