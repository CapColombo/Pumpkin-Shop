import { DeleteOutlined, PlusOutlined } from "@ant-design/icons"; // ✅ добавить DeleteOutlined
import {
  Button,
  Card,
  Col,
  Form,
  Image,
  Input,
  InputNumber,
  message,
  Modal,
  Row,
  Select,
  Spin,
  Switch,
  Upload,
} from "antd";
import type { UploadFile, UploadProps } from "antd/es/upload/interface";
import { useEffect, useState } from "react";
import { productsApi } from "../../../api/index.ts";
import { Category, Product } from "../../../types";

interface ProductModalProps {
  open: boolean;
  editingProduct: Product | null;
  categories: Category[];
  onClose: () => void;
  onSuccess: () => void;
}

interface ProductFormValues {
  name: string;
  categoryId: number;
  description: string;
  price: number;
  oldPrice: number | null;
  inStock: boolean;
  quantity: number;
  novelty: boolean;
  popular: boolean;
}

export const ProductModal = ({
  open,
  editingProduct,
  categories,
  onClose,
  onSuccess,
}: ProductModalProps) => {
  const [form] = Form.useForm<ProductFormValues>();
  const [loading, setLoading] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [deletedImages, setDeletedImages] = useState<string[]>([]);

  useEffect(() => {
    if (editingProduct?.images && editingProduct.images.length > 0) {
      const existingFiles = editingProduct.images.map((fullUrl, index) => {
        const cleanPath = fullUrl.replace(/^\/api\/products\/images\//, "");

        return {
          uid: `existing-${index}`,
          name: cleanPath.split("/").pop() || `image-${index}`,
          status: "done" as const,
          url: cleanPath,
          thumbUrl: fullUrl,
          response: { url: fullUrl },
        };
      });
      setFileList(existingFiles);
      setDeletedImages([]);
    } else {
      setFileList([]);
      setDeletedImages([]);
    }
  }, [editingProduct, open]);

  const handleOpen = () => {
    if (editingProduct) {
      form.setFieldsValue({
        name: editingProduct.name,
        categoryId: editingProduct.categoryId,
        description: editingProduct.description || "",
        price: editingProduct.price,
        oldPrice: editingProduct.oldPrice || null,
        quantity: editingProduct.quantity ?? 0,
        inStock: editingProduct.inStock,
        novelty: editingProduct.novelty,
        popular: editingProduct.popular,
      });
    } else {
      form.setFieldsValue({
        quantity: 0,
        inStock: true,
        categoryId: categories[0]?.id,
        novelty: false,
        popular: false,
      });
    }
  };

  const handleClose = () => {
    form.resetFields();
    setFileList([]);
    setDeletedImages([]);
    onClose();
  };

  const handleDeleteImage = (fullUrl: string) => {
    setDeletedImages((prev) => [...prev, fullUrl]);

    setFileList((prev) =>
      prev.filter((f) => f.thumbUrl !== fullUrl && f.url !== fullUrl),
    );

    message.success("Изображение будет удалено при сохранении");
  };

  const handleSubmit = async (values: ProductFormValues) => {
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("name", values.name);
      formData.append("categoryId", String(values.categoryId));
      formData.append("description", values.description || "");
      formData.append("price", String(values.price));
      formData.append(
        "oldPrice",
        values.oldPrice ? String(values.oldPrice) : "",
      );
      formData.append("quantity", String(values.quantity ?? 0));
      formData.append("inStock", String(values.inStock ?? true));
      formData.append("novelty", String(values.novelty ?? false));
      formData.append("popular", String(values.popular ?? false));

      const existingImages = fileList
        .filter((f) => f.status === "done" && !f.originFileObj)
        .map((f) => f.url!);

      if (existingImages.length > 0) {
        formData.append("existingImages", JSON.stringify(existingImages));
      }

      const newFiles = fileList
        .filter((f) => f.originFileObj)
        .map((f) => f.originFileObj as File);

      for (const file of newFiles) {
        formData.append("images", file);
      }

      if (deletedImages.length > 0) {
        formData.append("deletedImages", JSON.stringify(deletedImages));
      }

      if (editingProduct) {
        await productsApi.update(editingProduct.id, formData);
        message.success("Товар обновлён");
      } else {
        await productsApi.create(formData);
        message.success("Товар создан");
      }

      onSuccess();
      handleClose();
    } catch (error: any) {
      message.error(
        error.response?.data?.message || "Ошибка сохранения товара",
      );
    } finally {
      setLoading(false);
    }
  };

  const inStock = Form.useWatch("inStock", form);
  const quantity = Form.useWatch("quantity", form);

  useEffect(() => {
    if (quantity > 0) {
      form.setFieldsValue({ inStock: true });
    } else if (quantity === 0) {
      form.setFieldsValue({ inStock: false });
    }
  }, [quantity, form]);

  const handleInStockChange = (checked: boolean) => {
    if (checked && quantity === 0) {
      form.setFieldsValue({ quantity: 1 });
    } else if (!checked) {
      form.setFieldsValue({ quantity: 0 });
    }
  };

  const renderImageItem = (file: UploadFile) => {
    const imageUrl = file.thumbUrl || file.url;
    const isExisting = file.uid?.startsWith("existing");

    return (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          borderRadius: 8,
          overflow: "hidden",
          background: "#fdf3e4",
        }}
      >
        <img
          src={imageUrl}
          alt={file.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            padding: 4,
          }}
        />
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => {
            if (imageUrl) {
              handleDeleteImage(imageUrl);
            }
          }}
          style={{
            position: "absolute",
            top: 4,
            right: 4,
            background: "rgba(255,255,255,0.85)",
            borderRadius: "50%",
            width: 28,
            height: 28,
            padding: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        />
        {/* Метка для существующих изображений */}
        {isExisting && (
          <div
            style={{
              position: "absolute",
              bottom: 4,
              left: 4,
              background: "rgba(0,0,0,0.6)",
              color: "#fff",
              fontSize: 10,
              padding: "2px 6px",
              borderRadius: 4,
            }}
          >
            сохранено
          </div>
        )}
      </div>
    );
  };

  const uploadProps: UploadProps = {
    listType: "picture-card",
    fileList,
    accept: "image/*",
    maxCount: 8,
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

      setFileList((prev) => [
        ...prev,
        {
          uid: `new-${Date.now()}-${file.name}`,
          name: file.name,
          status: "done",
          originFileObj: file,
          thumbUrl: URL.createObjectURL(file),
        },
      ]);
      return false;
    },
    onRemove: (file) => {
      const imageUrl = file.thumbUrl || file.url;
      if (imageUrl && file.uid?.startsWith("existing")) {
        setDeletedImages((prev) => [...prev, imageUrl]);
      }
      setFileList((prev) => prev.filter((f) => f.uid !== file.uid));
      return true;
    },
    itemRender: (_, file) => {
      return renderImageItem(file);
    },
  };

  return (
    <Modal
      title={editingProduct ? "Редактировать товар" : "Новый товар"}
      open={open}
      onCancel={handleClose}
      onOk={() => form.submit()}
      confirmLoading={loading}
      width={720}
      afterOpenChange={(visible) => visible && handleOpen()}
      okText="Сохранить"
      cancelText="Отмена"
    >
      <Spin spinning={loading} description="Сохранение...">
        <Form<ProductFormValues>
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          {/* Название */}
          <Form.Item
            name="name"
            label="Название"
            rules={[{ required: true, message: "Введите название" }]}
          >
            <Input placeholder="Название товара" size="large" />
          </Form.Item>

          {/* Категория */}
          <Form.Item
            name="categoryId"
            label="Категория"
            rules={[{ required: true, message: "Выберите категорию" }]}
          >
            <Select
              options={categories.map((c) => ({
                value: c.id,
                label: c.name,
              }))}
              placeholder="Выберите категорию"
              size="large"
            />
          </Form.Item>

          {/* Описание */}
          <Form.Item name="description" label="Описание">
            <Input.TextArea rows={4} placeholder="Описание товара" />
          </Form.Item>

          {/* Цены */}
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="price"
                label="Цена (₽)"
                rules={[{ required: true, message: "Введите цену" }]}
              >
                <InputNumber
                  style={{ width: "100%" }}
                  min={0}
                  placeholder="0"
                  size="large"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="oldPrice" label="Старая цена (₽)">
                <InputNumber
                  style={{ width: "100%" }}
                  min={0}
                  placeholder="0"
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Карточка статусов */}
          <Card
            size="small"
            style={{
              background: "#fafafa",
              marginBottom: 16,
              border: "1px solid #f0f0f0",
            }}
          >
            <Row gutter={[16, 8]} align="middle">
              <Col xs={12} sm={6}>
                <Form.Item
                  name="quantity"
                  label="Количество"
                  style={{ marginBottom: 0 }}
                  rules={[{ required: true, message: "Укажите количество" }]}
                >
                  <InputNumber
                    style={{ width: "100%" }}
                    min={0}
                    max={9999}
                    placeholder="0"
                    size="small"
                  />
                </Form.Item>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Item
                  name="inStock"
                  label="В наличии"
                  valuePropName="checked"
                  style={{ marginBottom: 0 }}
                >
                  <Switch
                    size="small"
                    checked={inStock}
                    onChange={handleInStockChange}
                    disabled={quantity === 0}
                  />
                </Form.Item>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Item
                  name="novelty"
                  label="Новинка"
                  valuePropName="checked"
                  style={{ marginBottom: 0 }}
                >
                  <Switch size="small" />
                </Form.Item>
              </Col>
              <Col xs={12} sm={6}>
                <Form.Item
                  name="popular"
                  label="Хит"
                  valuePropName="checked"
                  style={{ marginBottom: 0 }}
                >
                  <Switch size="small" />
                </Form.Item>
              </Col>
            </Row>
          </Card>

          {/* Изображения */}
          <Form.Item label="Изображения (до 8 шт.)">
            <Upload {...uploadProps}>
              {fileList.length >= 8 ? null : (
                <div style={{ padding: "12px 0" }}>
                  <PlusOutlined style={{ fontSize: 24 }} />
                  <div style={{ marginTop: 8 }}>Загрузить</div>
                </div>
              )}
            </Upload>
            <div style={{ marginTop: 8, color: "#888", fontSize: 12 }}>
              Форматы: JPG, PNG, WebP. Максимум 5MB.
            </div>
            {deletedImages.length > 0 && (
              <div style={{ marginTop: 8, color: "#ff4d4f", fontSize: 12 }}>
                🗑️ Удалено изображений: {deletedImages.length}
              </div>
            )}
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
};
