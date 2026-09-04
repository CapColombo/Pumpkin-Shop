import { message } from "antd";
import { useCallback, useEffect, useState } from "react";
import { bannersApi, categoriesApi, productsApi } from "../../../api/index.ts";
import { Banner, Category, Product } from "../../../types";

interface ModalsState {
  product: boolean;
  banner: boolean;
}

interface EditingState {
  product: Product | null;
  banner: Banner | null;
}

export const useAdminData = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);

  const [modals, setModals] = useState<ModalsState>({
    product: false,
    banner: false,
  });

  const [editing, setEditing] = useState<EditingState>({
    product: null,
    banner: null,
  });

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [productsData, categoriesData, bannersData] = await Promise.all([
        productsApi.list(),
        categoriesApi.list(),
        bannersApi.list(),
      ]);

      setProducts(Array.isArray(productsData) ? productsData : []);
      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      setBanners(Array.isArray(bannersData) ? bannersData : []);
    } catch (error) {
      console.error("Failed to refresh data:", error);
      message.error("Ошибка загрузки данных");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const openProductModal = useCallback((product: Product | null = null) => {
    setEditing((prev) => ({ ...prev, product }));
    setModals((prev) => ({ ...prev, product: true }));
  }, []);

  const closeProductModal = useCallback(() => {
    setModals((prev) => ({ ...prev, product: false }));
    setEditing((prev) => ({ ...prev, product: null }));
  }, []);

  const openBannerModal = useCallback((banner: Banner | null = null) => {
    setEditing((prev) => ({ ...prev, banner }));
    setModals((prev) => ({ ...prev, banner: true }));
  }, []);

  const closeBannerModal = useCallback(() => {
    setModals((prev) => ({ ...prev, banner: false }));
    setEditing((prev) => ({ ...prev, banner: null }));
  }, []);

  const setCategoryModal = useCallback((open: boolean) => {
    // Категории управляются через локальный стейт в AdminPage
    // Этот метод оставлен для обратной совместимости
  }, []);

  return {
    products,
    setProducts,
    categories,
    setCategories,
    banners,
    setBanners,
    loading,
    refresh,
    modals,
    editing,
    openProductModal,
    closeProductModal,
    openBannerModal,
    closeBannerModal,
    setCategoryModal,
  };
};
