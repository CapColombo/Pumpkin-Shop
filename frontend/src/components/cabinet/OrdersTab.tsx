import { Empty, Spin, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { memo, useMemo } from "react";
import { LoaderWrapper } from "../../styles/pages/Cabinet.styles";
import { Order } from "../../types";

interface OrdersTabProps {
  orders: Order[];
  loading: boolean;
}

export const OrdersTab = memo(({ orders, loading }: OrdersTabProps) => {
  const columns: ColumnsType<Order> = useMemo(
    () => [
      {
        title: "№ заказа",
        dataIndex: "id",
        render: (id) => `#${id}`,
      },
      {
        title: "Дата",
        dataIndex: "createdAt",
        render: (date) =>
          date ? new Date(date).toLocaleDateString("ru-RU") : "—",
      },
      {
        title: "Сумма",
        dataIndex: "total",
        render: (total) => `${(total || 0).toLocaleString("ru-RU")} ₽`,
      },
      {
        title: "Статус",
        dataIndex: "status",
        render: (status) => {
          const statusMap: Record<string, { color: string; label: string }> = {
            new: { color: "orange", label: "Новый" },
            processing: { color: "blue", label: "В обработке" },
            shipped: { color: "purple", label: "Отправлен" },
            delivered: { color: "green", label: "Доставлен" },
            cancelled: { color: "red", label: "Отменён" },
          };
          const s = statusMap[status] || { color: "default", label: status };
          return <Tag color={s.color}>{s.label}</Tag>;
        },
      },
      {
        title: "Товаров",
        dataIndex: "items",
        render: (items) => items?.length || 0,
      },
    ],
    [],
  );

  if (loading) {
    return (
      <LoaderWrapper>
        <Spin size="large" />
      </LoaderWrapper>
    );
  }

  if (orders.length === 0) {
    return <Empty description="Заказов пока нет" />;
  }

  return (
    <Table<Order>
      dataSource={orders}
      columns={columns}
      pagination={{ pageSize: 10 }}
      rowKey="id"
    />
  );
});

OrdersTab.displayName = "OrdersTab";
