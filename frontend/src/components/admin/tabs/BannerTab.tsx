import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Empty,
  Image,
  message,
  Popconfirm,
  Space,
  Switch,
  Table,
  Tag,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import React from "react";
import { bannersApi } from "../../../api/index.ts";
import { Banner } from "../../../types";
import { SkeletonAdminTable } from "../SkeletonAdmin";

interface BannerTabProps {
  banners: Banner[];
  loading: boolean;
  onAdd: () => void;
  onEdit: (banner: Banner) => void;
  onRefresh: () => void;
  skeleton?: React.ReactNode;
}

const deleteBanner = async (id: number, onRefresh: () => void) => {
  try {
    await bannersApi.remove(id);
    message.success("Баннер удалён");
    onRefresh();
  } catch (error: any) {
    message.error(error.response?.data?.message || "Ошибка удаления баннера");
  }
};

export const BannerTab = React.memo(
  ({
    banners,
    loading,
    onAdd,
    onEdit,
    onRefresh,
    skeleton = <SkeletonAdminTable rows={3} columns={["name"]} />,
  }: BannerTabProps) => {
    const columns: ColumnsType<Banner> = [
      {
        title: "Изображение",
        key: "image",
        width: 100,
        render: (_, record) => (
          <Image
            src={record.image}
            alt={record.title}
            width={60}
            height={40}
            style={{ objectFit: "cover", borderRadius: 4 }}
            preview
            fallback="/images/placeholder.png"
          />
        ),
      },
      {
        title: "Заголовок",
        key: "title",
        render: (_, record) => <b>{record.title}</b>,
      },
      {
        title: "Показывать",
        key: "active",
        width: 100,
        render: (_, record) => <Switch checked={record.active} />,
      },
      {
        title: "Кнопка",
        key: "btn",
        width: 120,
        render: (_, record) => (
          <Tag color="blue">{record.buttonText || "Перейти"}</Tag>
        ),
      },
      {
        title: "Ссылка",
        key: "link",
        width: 120,
        render: (_, record) => (
          <span style={{ color: "#888", fontSize: 12 }}>
            {record.link || "/catalog"}
          </span>
        ),
      },
      {
        title: "Действия",
        key: "act",
        width: 120,
        render: (_, record) => (
          <Space>
            <Button
              type="text"
              icon={<EditOutlined />}
              onClick={() => onEdit(record)}
              title="Редактировать баннер"
            />
            <Popconfirm
              title="Удалить баннер?"
              description={`Удалить баннер "${record.title}"?`}
              onConfirm={() => deleteBanner(record.id, onRefresh)}
              okText="Да"
              cancelText="Нет"
            >
              <Button
                type="text"
                danger
                icon={<DeleteOutlined />}
                title="Удалить баннер"
              />
            </Popconfirm>
          </Space>
        ),
      },
    ];

    if (banners.length === 0 && !loading) {
      return (
        <Card
          title="Секция с баннером"
          extra={
            <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
              Добавить баннер
            </Button>
          }
        >
          <Empty description="Баннеров пока нет" />
        </Card>
      );
    }

    return (
      <Card
        title="Секция с баннером"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
            Добавить баннер
          </Button>
        }
      >
        {loading ? (
          skeleton
        ) : (
          <Table<Banner>
            dataSource={banners}
            columns={columns}
            rowKey="id"
            pagination={false}
            locale={{ emptyText: "Баннеров пока нет" }}
          />
        )}
      </Card>
    );
  },
);

BannerTab.displayName = "BannerTab";
