import { useCabinetData } from "@/hooks/cabinet/useCabinetData";
import { useCabinetForm } from "@/hooks/cabinet/useCabinetForm";
import { Tabs } from "antd";
import { useEffect, useMemo } from "react";
import { Navigate } from "react-router-dom";
import { FavoritesTab } from "../components/cabinet/FavoritesTab";
import { OrdersTab } from "../components/cabinet/OrdersTab";
import { ProfileTab } from "../components/cabinet/ProfileTab";
import { CABINET_TABS, TAB_LABELS } from "../constants/cabinet";
import { useAuthStore } from "../store/authStore";
import {
  PageSubtitle,
  PageTitle,
  Wrapper,
} from "../styles/pages/Cabinet.styles";

export default function CabinetPage() {
  const { user, isAuthenticated, updateProfile } = useAuthStore();

  const { favorites, orders, favLoading, orderLoading, loadData } =
    useCabinetData();

  const {
    form,
    loading: profileLoading,
    handleSave,
  } = useCabinetForm(user, updateProfile);

  useEffect(() => {
    if (isAuthenticated && user) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
      });
    }
  }, [isAuthenticated, user, form]);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, loadData]);

  const tabs = useMemo(
    () => [
      {
        key: CABINET_TABS.PROFILE,
        label: TAB_LABELS[CABINET_TABS.PROFILE],
        children: (
          <ProfileTab
            user={user}
            form={form}
            loading={profileLoading}
            onSave={handleSave}
          />
        ),
      },
      {
        key: CABINET_TABS.FAVORITES,
        label: TAB_LABELS[CABINET_TABS.FAVORITES],
        children: <FavoritesTab products={favorites} loading={favLoading} />,
      },
      {
        key: CABINET_TABS.ORDERS,
        label: TAB_LABELS[CABINET_TABS.ORDERS],
        children: <OrdersTab orders={orders} loading={orderLoading} />,
      },
    ],
    [
      user,
      form,
      profileLoading,
      handleSave,
      favorites,
      favLoading,
      orders,
      orderLoading,
    ],
  );

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Wrapper>
      <PageTitle>Личный кабинет</PageTitle>
      <PageSubtitle>Управляйте профилем, избранным и заказами</PageSubtitle>
      <Tabs items={tabs} />
    </Wrapper>
  );
}
