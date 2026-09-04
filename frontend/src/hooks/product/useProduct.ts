import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { productsApi } from "../../api";
import { Product } from "../../types";

interface UseProductReturn {
  product: Product | null;
  loading: boolean;
  loadProduct: () => Promise<void>;
}

export const useProduct = (): UseProductReturn => {
  const { id, slug } = useParams<{ id?: string; slug?: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProduct = useCallback(async () => {
    if (!id && !slug) return;

    setLoading(true);
    try {
      let data;
      if (id) {
        data = await productsApi.get(Number(id));
      } else if (slug) {
        data = await productsApi.getBySlug(slug);
      }
      setProduct(data || null);
    } catch {
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }, [id, slug]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  return {
    product,
    loading,
    loadProduct,
  };
};
