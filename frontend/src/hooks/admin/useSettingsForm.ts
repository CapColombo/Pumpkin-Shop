import { Form, message } from "antd";
import type { UploadFile } from "antd/es/upload/interface";
import { useCallback, useEffect, useState } from "react";
import { settingsApi } from "../../api/settings";
import { ShopSettings } from "../../types/Settings";

interface UseSettingsFormReturn {
  form: any;
  saving: boolean;
  initialLoading: boolean;
  fileList: UploadFile[];
  uploading: boolean;
  loadSettings: () => Promise<void>;
  handleSubmit: (values: ShopSettings) => Promise<void>;
  handleRemoveLogo: () => Promise<void>;
  setFileList: React.Dispatch<React.SetStateAction<UploadFile[]>>;
  setUploading: React.Dispatch<React.SetStateAction<boolean>>;
}

export const useSettingsForm = (
  onRefresh?: () => void,
): UseSettingsFormReturn => {
  const [form] = Form.useForm<ShopSettings>();
  const [saving, setSaving] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const loadSettings = useCallback(async () => {
    try {
      const data = await settingsApi.getSettings();
      form.setFieldsValue({
        ...data,
        navLinks: data.navLinks || [],
        footerLinks: data.footerLinks || [],
        socialLinks: data.socialLinks || [],
      });

      if (data.shopLogo) {
        setFileList([
          {
            uid: "existing-logo",
            name: data.shopLogo.split("/").pop() || "logo",
            status: "done",
            url: data.shopLogo,
            thumbUrl: data.shopLogo,
          },
        ]);
      } else {
        setFileList([]);
      }
    } catch {
      message.error("Ошибка загрузки настроек");
    } finally {
      setInitialLoading(false);
    }
  }, [form]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleRemoveLogo = async () => {
    const logoUrl = form.getFieldValue("shopLogo");
    if (logoUrl) {
      try {
        await settingsApi.deleteLogo(logoUrl);
      } catch {
        message.error("Ошибка при удалении логотипа");
      }
    }
    setFileList([]);
    form.setFieldsValue({ shopLogo: "" });
    message.success("Логотип удалён");
  };

  const handleSubmit = async (values: ShopSettings) => {
    setSaving(true);
    try {
      await settingsApi.updateSettings(values);
      message.success("Настройки сохранены");
      onRefresh?.();
    } catch {
      message.error("Ошибка сохранения настроек");
    } finally {
      setSaving(false);
    }
  };

  return {
    form,
    saving,
    initialLoading,
    fileList,
    uploading,
    loadSettings,
    handleSubmit,
    handleRemoveLogo,
    setFileList,
    setUploading,
  };
};
