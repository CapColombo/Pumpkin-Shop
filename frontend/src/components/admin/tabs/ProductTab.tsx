import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Popconfirm, Space, Table, Tag, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import React from "react";
import { productsApi } from "../../../api/index.ts";
import { Category, Product } from "../../../types";
import { SkeletonAdminTable } from "../SkeletonAdmin";

interface ProductTabProps {
  products: Product[];
  categories: Category[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (product: Product) => void;
  onRefresh: () => void;
  skeleton?: React.ReactNode;
}

const deleteProduct = async (id: number, onRefresh: () => void) => {
  try {
    await productsApi.remove(id);
    message.success("Товар удалён");
    onRefresh();
  } catch {
    message.error("Ошибка удаления товара");
  }
};

export const ProductTab = React.memo(
  ({
    products,
    categories,
    loading,
    onAdd,
    onEdit,
    onRefresh,
    skeleton = <SkeletonAdminTable rows={5} columns={["all"]} />,
  }: ProductTabProps) => {
    const columns: ColumnsType<Product> = [
      {
        title: "Товар",
        key: "name",
        render: (_, record) => (
          <Space>
            <img
              src={record.images[0]}
              alt={record.name}
              style={{
                width: 44,
                height: 44,
                objectFit: "contain",
                background: "#fdf3e4",
                borderRadius: 8,
              }}
              loading="lazy"
            />
            <b>{record.name}</b>
          </Space>
        ),
      },
      {
        title: "Категория",
        key: "category",
        render: (_, record) => {
          const cat = categories.find((c) => c.id === record.categoryId);
          return cat ? <Tag color="orange">{cat.name}</Tag> : <Tag>—</Tag>;
        },
      },
      {
        title: "Цена",
        key: "price",
        render: (_, record) => `${record.price.toLocaleString("ru-RU")} ₽`,
      },
      {
        title: "Наличие",
        key: "stock",
        render: (_, record) =>
          record.inStock ? (
            <Tag color="green">В наличии</Tag>
          ) : (
            <Tag color="red">Нет</Tag>
          ),
      },
      {
        title: "",
        key: "act",
        width: 120,
        render: (_, record) => (
          <Space>
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
            />
            <Popconfirm
              title="Удалить товар?"
              description={`Удалить "${record.name}"?`}
              onConfirm={() => deleteProduct(record.id, onRefresh)}
              okText="Да"
              cancelText="Нет"
            >
              <Button type="text" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </Space>
        ),
      },
    ];

    return (
      <Card
        title="Управление товарами"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
            Добавить товар
          </Button>
        }
      >
        {loading ? (
          skeleton
        ) : (
          <Table<Product>
            dataSource={products}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 8 }}
            locale={{ emptyText: "Товаров пока нет" }}
          />
        )}
      </Card>
    );
  },
);

ProductTab.displayName = "ProductTab";
