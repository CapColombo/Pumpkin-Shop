import { Form, Input, message, Modal } from "antd";
import { useEffect, useState } from "react";
import { categoriesApi } from "../../../api";
import { Category } from "../../../types";

interface CategoryModalProps {
  open: boolean;
  editingCategory: Category | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface CategoryFormValues {
  name: string;
  slug: string;
}

export const CategoryModal = ({
  open,
  editingCategory,
  onClose,
  onSuccess,
}: CategoryModalProps) => {
  const [form] = Form.useForm<CategoryFormValues>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingCategory && open) {
      form.setFieldsValue({
        name: editingCategory.name,
        slug: editingCategory.slug,
      });
    } else {
      form.resetFields();
    }
  }, [editingCategory, open, form]);

  const handleSubmit = async (values: CategoryFormValues) => {
    setLoading(true);
    try {
      if (editingCategory) {
        await categoriesApi.update(editingCategory.id, values);
        message.success("Категория обновлена");
      } else {
        await categoriesApi.create(values);
        message.success("Категория добавлена");
      }
      form.resetFields();
      onSuccess();
      onClose();
    } catch (error: any) {
      message.error(
        error.response?.data?.message || "Ошибка сохранения категории",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      title={editingCategory ? "Редактировать категорию" : "Новая категория"}
      open={open}
      onCancel={() => {
        form.resetFields();
        onClose();
      }}
      onOk={() => form.submit()}
      confirmLoading={loading}
      okText="Сохранить"
      cancelText="Отмена"
    >
      <Form<CategoryFormValues>
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          name="name"
          label="Название"
          rules={[{ required: true, message: "Введите название" }]}
        >
          <Input placeholder="Название категории" size="large" />
        </Form.Item>

        <Form.Item
          name="slug"
          label="Slug (латиницей)"
          rules={[
            { required: true, message: "Введите slug" },
            {
              pattern: /^[a-z0-9-]+$/,
              message: "Только латиница, цифры и дефис",
            },
          ]}
        >
          <Input placeholder="decor" size="large" />
        </Form.Item>
      </Form>
    </Modal>
  );
};
