import { PlusOutlined } from "@ant-design/icons";
import { Form, Image, Input, message, Modal, Switch, Upload } from "antd";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";
import { useEffect, useState } from "react";
import { bannersApi } from "../../../api/index.ts";
import { Banner } from "../../../types";

interface BannerModalProps {
  open: boolean;
  editingBanner: Banner | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface BannerFormValues {
  title: string;
  subtitle: string;
  text: string;
  buttonText: string;
  link: string;
  active: boolean;
}

export const BannerModal = ({
  open,
  editingBanner,
  onClose,
  onSuccess,
}: BannerModalProps) => {
  const [form] = Form.useForm<BannerFormValues>();
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const handleOpen = () => {
    if (editingBanner) {
      form.setFieldsValue({
        title: editingBanner.title,
        subtitle: editingBanner.subtitle || "",
        text: editingBanner.text || "",
        buttonText: editingBanner.buttonText || "",
        link: editingBanner.link || "/catalog",
        active: editingBanner.active,
      });
    } else {
      form.setFieldsValue({
        active: true,
        link: "/catalog",
        buttonText: "Перейти",
      });
    }
  };

  useEffect(() => {
    if (editingBanner?.image && open) {
      const imageUrl = editingBanner.image;
      setFileList([
        {
          uid: "existing-0",
          name: imageUrl.split("/").pop() || "banner-image",
          status: "done" as const,
          url: imageUrl,
          thumbUrl: imageUrl,
        },
      ]);
      form.setFieldsValue({
        title: editingBanner.title,
        subtitle: editingBanner.subtitle || "",
        text: editingBanner.text || "",
        buttonText: editingBanner.buttonText || "",
        link: editingBanner.link || "/catalog",
        active: editingBanner.active,
      });
    } else {
      setFileList([]);
      form.resetFields();
      form.setFieldsValue({
        active: true,
        link: "/catalog",
        buttonText: "Перейти",
      });
    }
  }, [editingBanner, open, form]);

  const handleSubmit = async (values: BannerFormValues) => {
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("title", values.title);
      formData.append("subtitle", values.subtitle || "");
      formData.append("text", values.text || "");
      formData.append("buttonText", values.buttonText || "Перейти");
      formData.append("link", values.link || "/catalog");
      formData.append("active", String(values.active ?? true));

      const imageFile = fileList.find((f) => f.originFileObj)?.originFileObj;
      if (imageFile) {
        formData.append("imageFile", imageFile);
      } else if (editingBanner && fileList.length === 0) {
        formData.append("removeImage", "true");
      }

      if (editingBanner) {
        await bannersApi.update(editingBanner.id, formData);
        message.success("Баннер обновлён");
      } else {
        await bannersApi.create(formData);
        message.success("Баннер создан");
      }

      onSuccess();
      onClose();
    } catch (error: any) {
      message.error(
        error.response?.data?.message || "Ошибка сохранения баннера",
      );
    } finally {
      setLoading(false);
    }
  };

  const uploadProps: UploadProps = {
    listType: "picture-card",
    fileList,
    maxCount: 1,
    accept: "image/*",
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("Можно загружать только изображения");
        return false;
      }
      const isLt5MB = file.size / 1024 / 1024 < 5;
      if (!isLt5MB) {
        message.error("Изображение должно быть меньше 5MB");
        return false;
      }

      setFileList([
        {
          uid: `new-${Date.now()}`,
          name: file.name,
          status: "done",
          originFileObj: file,
          thumbUrl: URL.createObjectURL(file),
        },
      ]);
      return false;
    },
    onRemove: () => {
      setFileList([]);
      return true;
    },
    onPreview: (file) => {
      const url = file.url || file.thumbUrl;
      if (url) {
        Modal.info({
          title: "Просмотр изображения",
          content: (
            <Image src={url} alt="Preview" style={{ maxWidth: "100%" }} />
          ),
          width: 600,
        });
      }
    },
  };

  return (
    <Modal
      title={editingBanner ? "Редактировать баннер" : "Новый баннер"}
      open={open}
      onCancel={() => {
        form.resetFields();
        setFileList([]);
        onClose();
      }}
      onOk={() => form.submit()}
      confirmLoading={loading}
      width={560}
      afterOpenChange={(visible) => visible && handleOpen()}
    >
      <Form<BannerFormValues>
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          name="title"
          label="Заголовок"
          rules={[{ required: true, message: "Введите заголовок" }]}
        >
          <Input placeholder="Заголовок баннера" size="large" />
        </Form.Item>

        <Form.Item name="subtitle" label="Подзаголовок">
          <Input placeholder="Подзаголовок баннера" size="large" />
        </Form.Item>

        <Form.Item name="text" label="Текст">
          <Input.TextArea rows={2} placeholder="Текст баннера" />
        </Form.Item>

        <Form.Item
          name="buttonText"
          label="Текст кнопки"
          rules={[{ required: true, message: "Введите текст кнопки" }]}
        >
          <Input placeholder="Перейти" size="large" />
        </Form.Item>

        <Form.Item name="link" label="Ссылка">
          <Input placeholder="/catalog" size="large" />
        </Form.Item>

        <Form.Item name="active" label="Активен" valuePropName="checked">
          <Switch />
        </Form.Item>

        <Form.Item
          label="Изображение"
          rules={[{ required: true, message: "Загрузите изображение" }]}
        >
          <Upload {...uploadProps}>
            {fileList.length === 0 && (
              <div style={{ padding: "16px 0" }}>
                <PlusOutlined style={{ fontSize: 24 }} />
                <div style={{ marginTop: 8 }}>Загрузить</div>
              </div>
            )}
          </Upload>
          <div style={{ marginTop: 8, color: "#888", fontSize: 12 }}>
            Форматы: JPG, PNG, WebP, SVG. Максимум 5MB.
          </div>
        </Form.Item>
      </Form>
    </Modal>
  );
};
