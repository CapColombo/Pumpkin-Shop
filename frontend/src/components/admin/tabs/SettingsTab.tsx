import { Button, Card, Form, Input } from "antd";
import { useSettingsForm } from "../../../hooks/admin/useSettingsForm";
import { ShopSettings } from "../../../types/Settings";
import { LogoUpload } from "../settings/LogoUpload";
import { SettingsFormFields } from "../settings/SettingsFormFields";

interface SettingsTabProps {
  onRefresh?: () => void;
}

export const SettingsTab = ({ onRefresh }: SettingsTabProps) => {
  const {
    form,
    saving,
    initialLoading,
    fileList,
    uploading,
    handleSubmit,
    handleRemoveLogo,
    setFileList,
    setUploading,
  } = useSettingsForm(onRefresh);

  if (initialLoading) {
    return <Card>Загрузка...</Card>;
  }

  return (
    <Card
      title="Настройки сайта"
      extra={
        <Button type="primary" loading={saving} onClick={() => form.submit()}>
          Сохранить
        </Button>
      }
    >
      <Form<ShopSettings> form={form} layout="vertical" onFinish={handleSubmit}>
        <Form.Item label="Логотип">
          <LogoUpload
            fileList={fileList}
            uploading={uploading}
            onFileListChange={setFileList}
            onUploadingChange={setUploading}
            onRemove={handleRemoveLogo}
            onSuccess={(url) => form.setFieldValue("shopLogo", url)}
          />
          <div style={{ marginTop: 8, color: "#888", fontSize: 12 }}>
            Форматы: JPG, PNG, WebP, SVG. Максимум 5MB.
          </div>
          {uploading && (
            <div style={{ marginTop: 8, color: "#1890FF" }}>Загрузка...</div>
          )}
        </Form.Item>

        <Form.Item name="shopLogo" hidden>
          <Input />
        </Form.Item>

        <SettingsFormFields />
      </Form>
    </Card>
  );
};
