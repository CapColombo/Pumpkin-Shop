import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Popconfirm, Space, Table, Tag, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import React from "react";
import { categoriesApi } from "../../../api";
import { Category } from "../../../types";
import { SkeletonAdminTable } from "../SkeletonAdmin";

interface CategoryTabProps {
  categories: Category[];
  loading: boolean;
  onAdd: () => void;
  onEdit?: (category: Category) => void;
  onRefresh: () => void;
  skeleton?: React.ReactNode;
}

const deleteCategory = async (id: number, onRefresh: () => void) => {
  try {
    await categoriesApi.remove(id);
    message.success("Категория удалена");
    onRefresh();
  } catch (error: any) {
    message.error(error.response?.data?.message || "Ошибка удаления категории");
  }
};

export const CategoryTab = React.memo(
  ({
    categories,
    loading,
    onAdd,
    onEdit,
    onRefresh,
    skeleton = <SkeletonAdminTable rows={3} columns={["name"]} />,
  }: CategoryTabProps) => {
    const columns: ColumnsType<Category> = [
      {
        title: "Название",
        dataIndex: "name",
        key: "name",
        render: (name) => <b>{name}</b>,
      },
      {
        title: "Slug",
        dataIndex: "slug",
        key: "slug",
        render: (slug) => <Tag color="blue">{slug}</Tag>,
      },
      {
        title: "Товаров",
        dataIndex: "productCount",
        key: "productCount",
        render: (count) => count ?? 0,
      },
      {
        title: "Действия",
        key: "actions",
        width: 120,
        render: (_, record) => (
          <Space>
            {onEdit && (
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={() => onEdit(record)}
                title="Редактировать категорию"
              />
            )}
            <Popconfirm
              title="Удалить категорию?"
              description={`Удалить категорию "${record.name}"?`}
              onConfirm={() => deleteCategory(record.id, onRefresh)}
              okText="Да"
              cancelText="Нет"
            >
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                title="Удалить категорию"
              />
            </Popconfirm>
          </Space>
        ),
      },
    ];

    return (
      <Card
        title="Категории товаров"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
            Добавить категорию
          </Button>
        }
      >
        {loading ? (
          skeleton
        ) : (
          <Table<Category>
            dataSource={categories}
            columns={columns}
            rowKey="id"
            pagination={false}
            locale={{ emptyText: "Категорий пока нет" }}
          />
        )}
      </Card>
    );
  },
);

CategoryTab.displayName = "CategoryTab";
