import { AppstoreOutlined, SettingOutlined } from "@ant-design/icons";
import { Tabs } from "antd";
import { useCallback, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  BannerModal,
  CategoryModal,
  ProductModal,
} from "../../components/admin/modals";
import {
  SkeletonAdminTable,
  SkeletonPreviewGrid,
} from "../../components/admin/SkeletonAdmin";
import {
  BannerTab,
  CategoryTab,
  PreviewTab,
  ProductTab,
  SettingsTab,
} from "../../components/admin/tabs";
import { useAuthStore } from "../../store/authStore";
import {
  AdminBadge,
  PageHeader,
  PageSubtitle,
  PageTitle,
  Wrapper,
} from "../../styles/pages/Admin.styles";
import { Category, User } from "../../types";
import { useAdminData } from "./hooks/useAdminData";

export default function AdminPage() {
  const user = useAuthStore((s) => s.user) as User | null;
  const isAdmin = user?.role === "admin";

  const {
    products,
    categories,
    banners,
    loading,
    refresh,
    modals,
    editing,
    openProductModal,
    closeProductModal,
    openBannerModal,
    closeBannerModal,
  } = useAdminData();

  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const handleOpenCategoryModal = useCallback(
    (category: Category | null = null) => {
      setEditingCategory(category);
      setCategoryModalOpen(true);
    },
    [],
  );

  const handleCloseCategoryModal = useCallback(() => {
    setCategoryModalOpen(false);
    setEditingCategory(null);
  }, []);

  if (!isAdmin) {
    return <Navigate to="/login" replace />;
  }

  const tabs = [
    {
      key: "products",
      label: "Товары",
      icon: <AppstoreOutlined />,
      children: (
        <ProductTab
          products={products}
          categories={categories}
          loading={loading}
          onAdd={() => openProductModal()}
          onEdit={openProductModal}
          onRefresh={refresh}
          skeleton={<SkeletonAdminTable rows={5} columns={["all"]} />}
        />
      ),
    },
    {
      key: "categories",
      label: "Категории",
      children: (
        <CategoryTab
          categories={categories}
          loading={loading}
          onAdd={() => handleOpenCategoryModal(null)}
          onEdit={handleOpenCategoryModal}
          onRefresh={refresh}
          skeleton={<SkeletonAdminTable rows={3} columns={["name"]} />}
        />
      ),
    },
    {
      key: "banners",
      label: "Баннеры",
      children: (
        <BannerTab
          banners={banners}
          loading={loading}
          onAdd={() => openBannerModal()}
          onEdit={openBannerModal}
          onRefresh={refresh}
          skeleton={<SkeletonAdminTable rows={3} columns={["name"]} />}
        />
      ),
    },
    {
      key: "settings",
      label: "Настройки",
      icon: <SettingOutlined />,
      children: <SettingsTab loading={loading} onRefresh={refresh} />,
    },
    {
      key: "preview",
      label: "Превью каталога",
      children: (
        <PreviewTab
          products={products}
          loading={loading}
          skeleton={<SkeletonPreviewGrid count={8} />}
        />
      ),
    },
  ];

  return (
    <Wrapper>
      <AdminBadge>Администратор</AdminBadge>
      <PageHeader>
        <PageTitle>Панель администратора</PageTitle>
        <PageSubtitle>
          Управление товарами, категориями, баннерами и настройками магазина
        </PageSubtitle>
      </PageHeader>

      <Tabs items={tabs} />

      <ProductModal
        open={modals.product}
        editingProduct={editing.product}
        categories={categories}
        onClose={closeProductModal}
        onSuccess={refresh}
      />

      <CategoryModal
        open={categoryModalOpen}
        editingCategory={editingCategory}
        onClose={handleCloseCategoryModal}
        onSuccess={() => {
          handleCloseCategoryModal();
          refresh();
        }}
      />

      <BannerModal
        open={modals.banner}
        editingBanner={editing.banner}
        onClose={closeBannerModal}
        onSuccess={refresh}
      />
    </Wrapper>
  );
}
